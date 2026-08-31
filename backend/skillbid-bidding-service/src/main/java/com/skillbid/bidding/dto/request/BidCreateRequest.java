package com.skillbid.bidding.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.UUID;

@Schema(description = "Proposal Bid Submission Request Payload")
public record BidCreateRequest(
        @Schema(description = "Target Project ID", example = "p1b2c3d4-e5f6-7890-abcd-1234567890ab")
        @NotNull(message = "Project ID is required")
        UUID projectId,

        @Schema(description = "Proposed Bid Amount (USD)", example = "1500.00")
        @NotNull(message = "Bid amount is required")
        @DecimalMin(value = "1.0", message = "Bid amount must be greater than zero")
        BigDecimal amount,

        @Schema(description = "Estimated Delivery Time (Days)", example = "10")
        @NotNull(message = "Delivery days is required")
        @Min(value = 1, message = "Delivery days must be at least 1 day")
        Integer deliveryDays,

        @Schema(description = "Proposal Cover Letter and Implementation Pitch")
        @NotBlank(message = "Cover letter is required")
        String coverLetter
) {}
