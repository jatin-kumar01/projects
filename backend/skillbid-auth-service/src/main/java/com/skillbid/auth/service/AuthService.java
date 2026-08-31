package com.skillbid.auth.service;

import com.skillbid.auth.dto.request.LoginRequest;
import com.skillbid.auth.dto.request.RegisterRequest;
import com.skillbid.auth.dto.request.TokenRefreshRequest;
import com.skillbid.auth.dto.response.AuthResponse;
import com.skillbid.auth.dto.response.UserSummaryResponse;

import java.util.UUID;

public interface AuthService {
    UserSummaryResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    AuthResponse refreshToken(TokenRefreshRequest request);
    void logout(UUID userId, String refreshToken);
    UserSummaryResponse getCurrentUser(UUID userId);
}
