package com.skillbid.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Schema(description = "User Authentication Login Payload")
public record LoginRequest(
        @Schema(description = "User email address", example = "jatin.dev@example.com")
        @NotBlank(message = "Email is required")
        @Email(message = "Must be a valid email address")
        String email,

        @Schema(description = "Account password", example = "SecurePassword123!")
        @NotBlank(message = "Password is required")
        String password
) {}
