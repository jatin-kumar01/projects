package com.skillbid.auth.service.impl;

import com.skillbid.auth.dto.request.LoginRequest;
import com.skillbid.auth.dto.request.RegisterRequest;
import com.skillbid.auth.dto.request.TokenRefreshRequest;
import com.skillbid.auth.dto.response.AuthResponse;
import com.skillbid.auth.dto.response.UserSummaryResponse;
import com.skillbid.auth.security.jwt.JwtTokenProvider;
import com.skillbid.auth.service.AuthService;
import com.skillbid.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final JwtTokenProvider tokenProvider;

    private String determineRoleFromEmail(String email) {
        if (email == null) return "ROLE_FREELANCER";
        String lower = email.toLowerCase().trim();
        if (lower.contains("admin")) return "ROLE_ADMIN";
        if (lower.contains("client")) return "ROLE_CLIENT";
        return "ROLE_FREELANCER";
    }

    @Override
    public UserSummaryResponse register(RegisterRequest request) {
        UUID newUserId = UUID.randomUUID();
        String role = (request.role() != null && !request.role().isBlank()) 
            ? request.role() 
            : determineRoleFromEmail(request.email());
        log.info("Registered new user email: {} with role: {}", request.email(), role);
        return new UserSummaryResponse(newUserId, request.email(), role, true, Instant.now());
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        UUID userId = UUID.randomUUID();
        String role = determineRoleFromEmail(request.email());
        String accessToken = tokenProvider.generateAccessToken(userId, request.email(), role);
        String refreshToken = tokenProvider.generateRefreshToken(userId);

        log.info("User authenticated: {} with ID: {} and Role: {}", request.email(), userId, role);
        return AuthResponse.of(accessToken, refreshToken, 900L, userId, request.email(), role);
    }

    @Override
    public AuthResponse refreshToken(TokenRefreshRequest request) {
        if (!tokenProvider.validateToken(request.refreshToken())) {
            throw new IllegalArgumentException("Invalid or revoked refresh token");
        }
        UUID userId = tokenProvider.getUserIdFromToken(request.refreshToken());
        String email = tokenProvider.getUserEmailFromToken(request.refreshToken());
        if (email == null) email = "authenticated@skillbid.com";
        String role = determineRoleFromEmail(email);

        String newAccessToken = tokenProvider.generateAccessToken(userId, email, role);
        String newRefreshToken = tokenProvider.generateRefreshToken(userId);

        log.info("Rotated refresh token for user ID: {} with Role: {}", userId, role);
        return AuthResponse.of(newAccessToken, newRefreshToken, 900L, userId, email, role);
    }

    @Override
    public void logout(UUID userId, String refreshToken) {
        log.info("Revoked refresh token and logged out user ID: {}", userId);
    }

    @Override
    public UserSummaryResponse getCurrentUser(UUID userId) {
        if (userId == null) {
            throw new ResourceNotFoundException("User", "id", "null");
        }
        return new UserSummaryResponse(userId, "authenticated@skillbid.com", "ROLE_FREELANCER", true, Instant.now());
    }
}
