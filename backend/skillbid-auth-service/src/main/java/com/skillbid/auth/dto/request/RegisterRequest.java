package com.skillbid.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Schema(description = "User Registration Payload")
public record RegisterRequest(
        @Schema(description = "Valid email address", example = "jatin.dev@example.com")
        @NotBlank(message = "Email is required")
        @Email(message = "Must be a valid email address")
        String email,

        @Schema(description = "Password (min 6 characters)", example = "SecurePassword123!")
        @NotBlank(message = "Password is required")
        @Size(min = 6, max = 100, message = "Password must be between 6 and 100 characters")
        String password,

        @Schema(description = "Account role", example = "ROLE_FREELANCER", allowableValues = {"ROLE_CLIENT", "ROLE_FREELANCER"})
        @NotBlank(message = "Role is required")
        @Pattern(regexp = "^(ROLE_CLIENT|ROLE_FREELANCER)$", message = "Role must be either ROLE_CLIENT or ROLE_FREELANCER")
        String role
) {}
