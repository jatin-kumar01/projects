package com.skillbid.chat.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.Instant;
import java.util.UUID;

@Schema(description = "Review Response Payload")
public record ReviewResponse(
        UUID id,
        UUID projectId,
        UUID reviewerId,
        UUID revieweeId,
        Integer rating,
        String comment,
        Instant createdAt
) {}
