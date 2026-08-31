package com.skillbid.common.security;

public final class SecurityConstants {
    private SecurityConstants() {}

    public static final String HEADER_CORRELATION_ID = "X-Correlation-ID";
    public static final String HEADER_USER_ID = "X-User-Id";
    public static final String HEADER_USER_ROLE = "X-User-Role";
    public static final String HEADER_USER_EMAIL = "X-User-Email";

    public static final String ROLE_CLIENT = "ROLE_CLIENT";
    public static final String ROLE_FREELANCER = "ROLE_FREELANCER";
    public static final String ROLE_ADMIN = "ROLE_ADMIN";
}
