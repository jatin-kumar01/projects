package com.skillbid.auth.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.UUID;

@Schema(description = "Authentication Success Response with Tokens")
public record AuthResponse(
        @Schema(description = "Signed RS256/HMAC JWT Access Token", example = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...")
        String accessToken,

        @Schema(description = "Refresh Token for session renewal", example = "d8e9f012-3456-7890-abcd-ef1234567890")
        String refreshToken,

        @Schema(description = "Authorization Scheme Header Type", example = "Bearer")
        String tokenType,

        @Schema(description = "Access Token validity period in seconds", example = "900")
        long expiresInSeconds,

        @Schema(description = "Authenticated User UUID", example = "a1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID userId,

        @Schema(description = "User Email", example = "jatin.dev@example.com")
        String email,

        @Schema(description = "Assigned User Role", example = "ROLE_FREELANCER")
        String role
) {
    public static AuthResponse of(String accessToken, String refreshToken, long expiresInSeconds, UUID userId, String email, String role) {
        return new AuthResponse(accessToken, refreshToken, "Bearer", expiresInSeconds, userId, email, role);
    }
}
