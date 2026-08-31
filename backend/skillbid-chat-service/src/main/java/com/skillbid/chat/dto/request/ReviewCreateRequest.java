package com.skillbid.chat.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

@Schema(description = "Review Creation Request Payload")
public record ReviewCreateRequest(
        @Schema(description = "Completed Project ID")
        @NotNull(message = "Project ID is required")
        UUID projectId,

        @Schema(description = "User ID being reviewed")
        @NotNull(message = "Reviewee ID is required")
        UUID revieweeId,

        @Schema(description = "Rating Score (1-5 Stars)", example = "5")
        @NotNull(message = "Rating is required")
        @Min(value = 1, message = "Rating must be at least 1")
        @Max(value = 5, message = "Rating cannot exceed 5")
        Integer rating,

        @Schema(description = "Review Feedback Comment")
        @NotBlank(message = "Comment is required")
        String comment
) {}
