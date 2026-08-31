package com.skillbid.chat.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.Instant;
import java.util.UUID;

@Schema(description = "Notification Response Payload")
public record NotificationResponse(
        UUID id,
        UUID userId,
        String title,
        String message,
        String type,
        Boolean isRead,
        Instant createdAt
) {}
