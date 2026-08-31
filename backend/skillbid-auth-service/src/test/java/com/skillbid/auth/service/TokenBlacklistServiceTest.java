package com.skillbid.auth.service;

import com.skillbid.auth.service.impl.TokenBlacklistServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;

import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class TokenBlacklistServiceTest {

    @Mock
    private RedisTemplate<String, Object> redisTemplate;

    @Mock
    private ValueOperations<String, Object> valueOperations;

    @InjectMocks
    private TokenBlacklistServiceImpl blacklistService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        when(redisTemplate.opsForValue()).thenReturn(valueOperations);
    }

    @Test
    void shouldBlacklistTokenWithTTL() {
        String token = "test.jwt.token";
        long ttlSeconds = 900L;

        blacklistService.blacklistToken(token, ttlSeconds);

        verify(valueOperations).set("auth:token:blacklisted:" + token, "revoked", ttlSeconds, TimeUnit.SECONDS);
    }

    @Test
    void shouldReturnTrueWhenTokenIsBlacklisted() {
        String token = "blacklisted.jwt.token";
        when(redisTemplate.hasKey("auth:token:blacklisted:" + token)).thenReturn(true);

        boolean isBlacklisted = blacklistService.isTokenBlacklisted(token);

        assertTrue(isBlacklisted);
    }

    @Test
    void shouldReturnFalseWhenTokenIsNotBlacklisted() {
        String token = "valid.jwt.token";
        when(redisTemplate.hasKey("auth:token:blacklisted:" + token)).thenReturn(false);

        boolean isBlacklisted = blacklistService.isTokenBlacklisted(token);

        assertFalse(isBlacklisted);
    }
}
