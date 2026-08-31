package com.skillbid.admin.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

@Schema(description = "User Account Active Status Update Request Payload")
public record UserStatusUpdateRequest(
        @Schema(description = "User Account Active State", example = "true")
        @NotNull(message = "Active status is required")
        Boolean isActive,

        @Schema(description = "Reason for moderation action", example = "Account reinstated following verification")
        String reason
) {}
