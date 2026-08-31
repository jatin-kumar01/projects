package com.skillbid.auth.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;
import java.util.UUID;

@Schema(description = "User Profile Identity Summary Response")
public record UserSummaryResponse(
        @Schema(description = "User UUID", example = "a1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID userId,

        @Schema(description = "User Email", example = "jatin.dev@example.com")
        String email,

        @Schema(description = "User Role", example = "ROLE_FREELANCER")
        String role,

        @Schema(description = "Account Active Status", example = "true")
        boolean isActive,

        @Schema(description = "Account Registration Timestamp")
        Instant createdAt
) {}
