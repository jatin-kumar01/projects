package com.skillbid.project.dto.response;

import com.skillbid.project.entity.ProjectStatus;
import io.swagger.v3.oas.annotations.media.Schema;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Schema(description = "Project Details Response Payload")
public record ProjectResponse(
        @Schema(description = "Project ID", example = "p1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID id,

        @Schema(description = "Client User ID", example = "c1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID clientId,

        @Schema(description = "Project Title", example = "Build High-Performance Microservices Backend")
        String title,

        @Schema(description = "Detailed Specification")
        String description,

        @Schema(description = "Category", example = "Backend Development")
        String category,

        @Schema(description = "Minimum Budget USD", example = "1000.00")
        BigDecimal budgetMin,

        @Schema(description = "Maximum Budget USD", example = "3000.00")
        BigDecimal budgetMax,

        @Schema(description = "Bidding Deadline")
        Instant deadline,

        @Schema(description = "Lifecycle Status", example = "OPEN")
        ProjectStatus status,

        @Schema(description = "List of required skills")
        List<String> requiredSkills,

        @Schema(description = "Creation Timestamp")
        Instant createdAt,

        @Schema(description = "Last Update Timestamp")
        Instant updatedAt
) {}
