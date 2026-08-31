package com.skillbid.auth.service;

import com.skillbid.auth.dto.request.LoginRequest;
import com.skillbid.auth.dto.request.RegisterRequest;
import com.skillbid.auth.dto.request.TokenRefreshRequest;
import com.skillbid.auth.dto.response.AuthResponse;
import com.skillbid.auth.dto.response.UserSummaryResponse;
import com.skillbid.auth.security.jwt.JwtTokenProvider;
import com.skillbid.auth.service.impl.AuthServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

class AuthServiceTest {

    @Mock
    private JwtTokenProvider tokenProvider;

    @InjectMocks
    private AuthServiceImpl authService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void shouldRegisterUser() {
        RegisterRequest request = new RegisterRequest("jatin@example.com", "Password123!", "ROLE_CLIENT");

        UserSummaryResponse response = authService.register(request);

        assertNotNull(response);
        assertNotNull(response.userId());
        assertEquals("jatin@example.com", response.email());
        assertEquals("ROLE_CLIENT", response.role());
    }

    @Test
    void shouldLoginUserAndReturnAuthTokens() {
        LoginRequest request = new LoginRequest("jatin@example.com", "Password123!");
        when(tokenProvider.generateAccessToken(any(UUID.class), eq("jatin@example.com"), eq("ROLE_FREELANCER")))
                .thenReturn("access.jwt.token");
        when(tokenProvider.generateRefreshToken(any(UUID.class)))
                .thenReturn("refresh.uuid.token");

        AuthResponse response = authService.login(request);

        assertNotNull(response);
        assertEquals("access.jwt.token", response.accessToken());
        assertEquals("refresh.uuid.token", response.refreshToken());
        assertEquals("Bearer", response.tokenType());
    }

    @Test
    void shouldRotateRefreshTokenSuccessfully() {
        String refreshToken = "valid.refresh.token";
        UUID userId = UUID.randomUUID();

        when(tokenProvider.validateToken(refreshToken)).thenReturn(true);
        when(tokenProvider.getUserIdFromToken(refreshToken)).thenReturn(userId);
        when(tokenProvider.generateAccessToken(any(UUID.class), anyString(), anyString())).thenReturn("new.access.jwt");
        when(tokenProvider.generateRefreshToken(any(UUID.class))).thenReturn("new.refresh.uuid");

        TokenRefreshRequest request = new TokenRefreshRequest(refreshToken);
        AuthResponse response = authService.refreshToken(request);

        assertNotNull(response);
        assertEquals("new.access.jwt", response.accessToken());
        assertEquals("new.refresh.uuid", response.refreshToken());
    }
}
