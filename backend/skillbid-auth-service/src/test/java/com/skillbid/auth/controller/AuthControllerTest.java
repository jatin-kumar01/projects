package com.skillbid.auth.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillbid.auth.dto.request.LoginRequest;
import com.skillbid.auth.dto.request.RegisterRequest;
import com.skillbid.auth.dto.request.TokenRefreshRequest;
import com.skillbid.auth.dto.response.AuthResponse;
import com.skillbid.auth.dto.response.UserSummaryResponse;
import com.skillbid.auth.security.jwt.JwtTokenProvider;
import com.skillbid.auth.service.AuthService;
import com.skillbid.auth.service.TokenBlacklistService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = AuthController.class)
@AutoConfigureMockMvc(addFilters = false)
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private AuthService authService;

    @MockitoBean
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private TokenBlacklistService tokenBlacklistService;

    @Test
    void shouldRegisterUserSuccessfully() throws Exception {
        RegisterRequest request = new RegisterRequest("test@example.com", "Password123!", "ROLE_FREELANCER");
        UserSummaryResponse response = new UserSummaryResponse(UUID.randomUUID(), "test@example.com", "ROLE_FREELANCER", true, Instant.now());

        when(authService.register(any(RegisterRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.email").value("test@example.com"))
                .andExpect(jsonPath("$.data.role").value("ROLE_FREELANCER"));
    }

    @Test
    void shouldFailValidationOnInvalidRegisterRequest() throws Exception {
        RegisterRequest request = new RegisterRequest("invalid-email", "123", "INVALID_ROLE");

        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void shouldLoginUserSuccessfully() throws Exception {
        LoginRequest request = new LoginRequest("user@example.com", "Password123!");
        AuthResponse response = AuthResponse.of("access.jwt.token", "refresh.uuid.token", 900L, UUID.randomUUID(), "user@example.com", "ROLE_FREELANCER");

        when(authService.login(any(LoginRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.accessToken").value("access.jwt.token"))
                .andExpect(jsonPath("$.data.tokenType").value("Bearer"));
    }

    @Test
    void shouldRefreshTokenSuccessfully() throws Exception {
        TokenRefreshRequest request = new TokenRefreshRequest("valid.refresh.token");
        AuthResponse response = AuthResponse.of("new.access.jwt", "new.refresh.uuid", 900L, UUID.randomUUID(), "user@example.com", "ROLE_FREELANCER");

        when(authService.refreshToken(any(TokenRefreshRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/auth/refresh")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.accessToken").value("new.access.jwt"));
    }
}
