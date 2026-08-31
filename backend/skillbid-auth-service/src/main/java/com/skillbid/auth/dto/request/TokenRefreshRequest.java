package com.skillbid.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "Token Refresh Payload")
public record TokenRefreshRequest(
        @Schema(description = "Unexpired refresh token string", example = "d8e9f012-3456-7890-abcd-ef1234567890")
        @NotBlank(message = "Refresh token is required")
        String refreshToken
) {}
