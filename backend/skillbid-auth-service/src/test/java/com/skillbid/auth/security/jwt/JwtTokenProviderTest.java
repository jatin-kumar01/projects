package com.skillbid.auth.security.jwt;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class JwtTokenProviderTest {

    private JwtTokenProvider tokenProvider;
    private final String secret = "404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970";
    private final UUID testUserId = UUID.randomUUID();
    private final String testEmail = "freelancer@example.com";
    private final String testRole = "ROLE_FREELANCER";

    @BeforeEach
    void setUp() {
        tokenProvider = new JwtTokenProvider(secret, 900000L, 604800000L);
    }

    @Test
    void shouldGenerateAndValidateAccessToken() {
        String token = tokenProvider.generateAccessToken(testUserId, testEmail, testRole);

        assertNotNull(token);
        assertTrue(tokenProvider.validateToken(token));
        assertEquals(testUserId, tokenProvider.getUserIdFromToken(token));
        assertEquals(testEmail, tokenProvider.getUserEmailFromToken(token));
        assertEquals(testRole, tokenProvider.getUserRoleFromToken(token));
    }

    @Test
    void shouldGenerateAndValidateRefreshToken() {
        String refreshToken = tokenProvider.generateRefreshToken(testUserId);

        assertNotNull(refreshToken);
        assertTrue(tokenProvider.validateToken(refreshToken));
        assertEquals(testUserId, tokenProvider.getUserIdFromToken(refreshToken));
    }

    @Test
    void shouldFailForTamperedToken() {
        String token = tokenProvider.generateAccessToken(testUserId, testEmail, testRole);
        String tamperedToken = token + "bad";

        assertFalse(tokenProvider.validateToken(tamperedToken));
    }
}
