package com.skillbid.auth.service;

import com.skillbid.auth.dto.AuthResponse;
import com.skillbid.auth.dto.LoginRequest;
import com.skillbid.auth.dto.RegisterRequest;
import com.skillbid.auth.entity.*;
import com.skillbid.auth.exception.SkillBidException;
import com.skillbid.auth.repository.ClientProfileRepository;
import com.skillbid.auth.repository.FreelancerProfileRepository;
import com.skillbid.auth.repository.UserRepository;
import com.skillbid.auth.security.JwtUtils;
import com.skillbid.auth.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final ClientProfileRepository clientProfileRepository;
    private final FreelancerProfileRepository freelancerProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new SkillBidException.BadRequestException("Email address is already in use.");
        }

        if (request.getRole() == Role.ROLE_ADMIN) {
            throw new SkillBidException.BadRequestException("Admin registration is not allowed via public endpoint.");
        }

        // Clients start as PENDING until approved by Admin; Freelancers start APPROVED
        AccountStatus initialStatus = (request.getRole() == Role.ROLE_CLIENT) 
                ? AccountStatus.PENDING 
                : AccountStatus.APPROVED;

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phoneNumber(request.getPhoneNumber())
                .status(initialStatus)
                .roles(Collections.singleton(request.getRole()))
                .build();

        User savedUser = userRepository.save(user);

        // Initialize matching profile row
        if (request.getRole() == Role.ROLE_CLIENT) {
            ClientProfile clientProfile = ClientProfile.builder()
                    .user(savedUser)
                    .build();
            clientProfileRepository.save(clientProfile);
        } else if (request.getRole() == Role.ROLE_FREELANCER) {
            FreelancerProfile freelancerProfile = FreelancerProfile.builder()
                    .user(savedUser)
                    .build();
            freelancerProfileRepository.save(freelancerProfile);
        }

        // Authenticate automatically on successful registration
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = jwtUtils.generateToken(authentication, savedUser.getId());

        return AuthResponse.builder()
                .token(jwt)
                .type("Bearer")
                .id(savedUser.getId())
                .email(savedUser.getEmail())
                .fullName(savedUser.getFullName())
                .status(savedUser.getStatus())
                .roles(savedUser.getRoles().stream().map(Enum::name).collect(Collectors.toSet()))
                .build();
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        UserDetailsImpl userPrincipal = (UserDetailsImpl) authentication.getPrincipal();

        String jwt = jwtUtils.generateToken(authentication, userPrincipal.getId());
        Set<String> roles = userPrincipal.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toSet());

        return AuthResponse.builder()
                .token(jwt)
                .type("Bearer")
                .id(userPrincipal.getId())
                .email(userPrincipal.getEmail())
                .fullName(userPrincipal.getFullName())
                .status(userPrincipal.getStatus())
                .roles(roles)
                .build();
    }
}
