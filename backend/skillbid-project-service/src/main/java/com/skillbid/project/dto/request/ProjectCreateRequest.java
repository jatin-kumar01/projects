package com.skillbid.project.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

@Schema(description = "Project Creation Request Payload")
public record ProjectCreateRequest(
        @Schema(description = "Project Title", example = "Build High-Performance Microservices Backend")
        @NotBlank(message = "Title is required")
        @Size(max = 200, message = "Title cannot exceed 200 characters")
        String title,

        @Schema(description = "Detailed Project Specification")
        @NotBlank(message = "Description is required")
        String description,

        @Schema(description = "Project Category Domain", example = "Backend Development")
        @NotBlank(message = "Category is required")
        String category,

        @Schema(description = "Minimum Budget (USD)", example = "1000.00")
        @NotNull(message = "Minimum budget is required")
        @DecimalMin(value = "1.0", message = "Minimum budget must be greater than zero")
        BigDecimal budgetMin,

        @Schema(description = "Maximum Budget (USD)", example = "3000.00")
        @NotNull(message = "Maximum budget is required")
        @DecimalMin(value = "1.0", message = "Maximum budget must be greater than zero")
        BigDecimal budgetMax,

        @Schema(description = "Project Bidding Deadline")
        @NotNull(message = "Deadline is required")
        @Future(message = "Deadline must be in the future")
        Instant deadline,

        @Schema(description = "List of required skills", example = "[\"Java\", \"Spring Boot\", \"PostgreSQL\"]")
        @NotEmpty(message = "At least one required skill must be specified")
        List<String> requiredSkills
) {}
