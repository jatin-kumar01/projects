package com.skillbid.bidding.dto.request;

import com.skillbid.bidding.entity.BidStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Bid Status Update Request Payload")
public record BidStatusUpdateRequest(
        @Schema(description = "New Bid Status", example = "ACCEPTED")
        @NotNull(message = "Status is required")
        BidStatus status
) {}
