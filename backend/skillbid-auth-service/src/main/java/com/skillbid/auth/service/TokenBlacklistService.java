package com.skillbid.auth.service;

public interface TokenBlacklistService {
    void blacklistToken(String token, long ttlSeconds);
    boolean isTokenBlacklisted(String token);
}
