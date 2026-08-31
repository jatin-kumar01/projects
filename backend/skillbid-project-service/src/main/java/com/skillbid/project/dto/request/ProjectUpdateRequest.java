package com.skillbid.project.dto.request;

import com.skillbid.project.entity.ProjectStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

@Schema(description = "Project Update Request Payload")
public record ProjectUpdateRequest(
        @Schema(description = "Project Title")
        @NotBlank(message = "Title is required")
        @Size(max = 200)
        String title,

        @Schema(description = "Detailed Specification")
        @NotBlank(message = "Description is required")
        String description,

        @Schema(description = "Category")
        @NotBlank(message = "Category is required")
        String category,

        @Schema(description = "Minimum Budget")
        @NotNull @DecimalMin("1.0")
        BigDecimal budgetMin,

        @Schema(description = "Maximum Budget")
        @NotNull @DecimalMin("1.0")
        BigDecimal budgetMax,

        @Schema(description = "Deadline")
        @NotNull
        Instant deadline,

        @Schema(description = "Project Status", example = "OPEN")
        @NotNull
        ProjectStatus status,

        @Schema(description = "Required Skills")
        List<String> requiredSkills
) {}
