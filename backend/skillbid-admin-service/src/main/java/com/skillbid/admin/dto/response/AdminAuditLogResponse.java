package com.skillbid.admin.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.Instant;
import java.util.UUID;

@Schema(description = "Admin Audit Log Entry Response Payload")
public record AdminAuditLogResponse(
        UUID id,
        UUID adminId,
        String actionType,
        String targetEntity,
        UUID targetId,
        String details,
        Instant createdAt
) {}
