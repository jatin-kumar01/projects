package com.skillbid.auth.service;

import com.skillbid.auth.dto.ClientProfileDto;
import com.skillbid.auth.dto.FreelancerProfileDto;
import com.skillbid.auth.dto.StatusUpdateRequest;
import com.skillbid.auth.dto.UserResponse;
import com.skillbid.auth.entity.*;
import com.skillbid.auth.exception.SkillBidException;
import com.skillbid.auth.repository.ClientProfileRepository;
import com.skillbid.auth.repository.FreelancerProfileRepository;
import com.skillbid.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final ClientProfileRepository clientProfileRepository;
    private final FreelancerProfileRepository freelancerProfileRepository;

    @Override
    @Transactional(readOnly = true)
    public FreelancerProfileDto getFreelancerProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new SkillBidException.ResourceNotFoundException("User not found with id: " + userId));

        FreelancerProfile profile = freelancerProfileRepository.findById(userId)
                .orElseGet(() -> FreelancerProfile.builder().user(user).build());

        return FreelancerProfileDto.builder()
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .title(profile.getTitle())
                .overview(profile.getOverview())
                .hourlyRate(profile.getHourlyRate())
                .githubUrl(profile.getGithubUrl())
                .portfolioUrl(profile.getPortfolioUrl())
                .skills(profile.getSkills())
                .build();
    }

    @Override
    @Transactional
    public FreelancerProfileDto updateFreelancerProfile(String email, FreelancerProfileDto dto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new SkillBidException.ResourceNotFoundException("User not found with email: " + email));

        FreelancerProfile profile = freelancerProfileRepository.findById(user.getId())
                .orElse(FreelancerProfile.builder().user(user).build());

        profile.setTitle(dto.getTitle());
        profile.setOverview(dto.getOverview());
        profile.setHourlyRate(dto.getHourlyRate());
        profile.setGithubUrl(dto.getGithubUrl());
        profile.setPortfolioUrl(dto.getPortfolioUrl());
        if (dto.getSkills() != null) {
            profile.setSkills(dto.getSkills());
        }

        freelancerProfileRepository.save(profile);
        return getFreelancerProfile(user.getId());
    }

    @Override
    @Transactional(readOnly = true)
    public ClientProfileDto getClientProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new SkillBidException.ResourceNotFoundException("User not found with id: " + userId));

        ClientProfile profile = clientProfileRepository.findById(userId)
                .orElseGet(() -> ClientProfile.builder().user(user).build());

        return ClientProfileDto.builder()
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .companyName(profile.getCompanyName())
                .industry(profile.getIndustry())
                .websiteUrl(profile.getWebsiteUrl())
                .companyDescription(profile.getCompanyDescription())
                .status(user.getStatus())
                .build();
    }

    @Override
    @Transactional
    public ClientProfileDto updateClientProfile(String email, ClientProfileDto dto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new SkillBidException.ResourceNotFoundException("User not found with email: " + email));

        ClientProfile profile = clientProfileRepository.findById(user.getId())
                .orElse(ClientProfile.builder().user(user).build());

        profile.setCompanyName(dto.getCompanyName());
        profile.setIndustry(dto.getIndustry());
        profile.setWebsiteUrl(dto.getWebsiteUrl());
        profile.setCompanyDescription(dto.getCompanyDescription());

        clientProfileRepository.save(profile);
        return getClientProfile(user.getId());
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new SkillBidException.ResourceNotFoundException("User not found: " + email));
        return mapToUserResponse(user);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToUserResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponse> getClientsByStatus(AccountStatus status) {
        return userRepository.findByStatus(status).stream()
                .filter(u -> u.getRoles().contains(Role.ROLE_CLIENT))
                .map(this::mapToUserResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public UserResponse updateUserStatus(Long userId, StatusUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new SkillBidException.ResourceNotFoundException("User not found: " + userId));

        user.setStatus(request.getStatus());
        User updatedUser = userRepository.save(user);
        return mapToUserResponse(updatedUser);
    }

    private UserResponse mapToUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .phoneNumber(user.getPhoneNumber())
                .status(user.getStatus())
                .roles(user.getRoles().stream().map(Enum::name).collect(Collectors.toSet()))
                .createdAt(user.getCreatedAt())
                .build();
    }
}
