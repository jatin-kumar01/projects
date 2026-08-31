package com.skillbid.chat.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.Instant;
import java.util.UUID;

@Schema(description = "Chat Message Response Payload")
public record ChatMessageResponse(
        UUID id,
        UUID projectId,
        UUID senderId,
        UUID recipientId,
        String content,
        Boolean isRead,
        Instant createdAt
) {}
