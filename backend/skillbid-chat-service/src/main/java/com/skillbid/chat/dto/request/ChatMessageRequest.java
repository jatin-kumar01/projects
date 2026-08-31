package com.skillbid.chat.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

@Schema(description = "Chat Message Request Payload")
public record ChatMessageRequest(
        @Schema(description = "Target Project Workspace ID")
        @NotNull(message = "Project ID is required")
        UUID projectId,

        @Schema(description = "Recipient User ID")
        @NotNull(message = "Recipient ID is required")
        UUID recipientId,

        @Schema(description = "Message Body Text")
        @NotBlank(message = "Content is required")
        String content
) {}
