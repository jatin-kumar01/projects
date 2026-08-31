package com.skillbid.bidding.dto.response;

import com.skillbid.bidding.entity.BidStatus;
import io.swagger.v3.oas.annotations.media.Schema;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Schema(description = "Proposal Bid Response Payload")
public record BidResponse(
        @Schema(description = "Bid ID", example = "b1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID id,

        @Schema(description = "Project ID", example = "p1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID projectId,

        @Schema(description = "Freelancer User ID", example = "f1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID freelancerId,

        @Schema(description = "Proposed Amount USD", example = "1500.00")
        BigDecimal amount,

        @Schema(description = "Estimated Delivery Days", example = "10")
        Integer deliveryDays,

        @Schema(description = "Proposal Pitch & Cover Letter")
        String coverLetter,

        @Schema(description = "Bid Status", example = "PROPOSED")
        BidStatus status,

        @Schema(description = "Submission Timestamp")
        Instant createdAt,

        @Schema(description = "Last Update Timestamp")
        Instant updatedAt
) {}
