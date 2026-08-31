package com.skillbid.bidding.controller;

import com.skillbid.bidding.dto.request.BidCreateRequest;
import com.skillbid.bidding.dto.request.BidStatusUpdateRequest;
import com.skillbid.bidding.dto.response.BidResponse;
import com.skillbid.bidding.service.BidService;
import com.skillbid.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/bids")
@RequiredArgsConstructor
@Tag(name = "Bidding & Proposal API", description = "Endpoints for proposal submission, client bid evaluation, acceptance, and bid status updates")
public class BidController {

    private final BidService bidService;

    @PostMapping
    @Operation(summary = "Submit Proposal Bid", description = "Submits a new proposal bid for a project by the authenticated freelancer.")
    public ResponseEntity<ApiResponse<BidResponse>> submitBid(
            @RequestHeader("X-User-Id") String userIdStr,
            @Valid @RequestBody BidCreateRequest request) {
        UUID freelancerId = UUID.fromString(userIdStr);
        BidResponse response = bidService.submitBid(freelancerId, request);
        return new ResponseEntity<>(ApiResponse.success("Proposal bid submitted successfully.", response), HttpStatus.CREATED);
    }

    @GetMapping("/project/{projectId}")
    @Operation(summary = "Get Bids for Project", description = "Retrieves all proposal bids submitted for a specific project.")
    public ResponseEntity<ApiResponse<List<BidResponse>>> getBidsByProject(
            @PathVariable("projectId") UUID projectId) {
        List<BidResponse> bids = bidService.getBidsByProjectId(projectId);
        return ResponseEntity.ok(ApiResponse.success("Project bids retrieved successfully.", bids));
    }

    @GetMapping("/freelancer/me")
    @Operation(summary = "Get Freelancer Proposals", description = "Retrieves all proposal bids submitted by the authenticated freelancer.")
    public ResponseEntity<ApiResponse<List<BidResponse>>> getMyBids(
            @RequestHeader("X-User-Id") String userIdStr) {
        UUID freelancerId = UUID.fromString(userIdStr);
        List<BidResponse> bids = bidService.getBidsByFreelancerId(freelancerId);
        return ResponseEntity.ok(ApiResponse.success("Freelancer proposals retrieved successfully.", bids));
    }

    @PatchMapping("/{bidId}/status")
    @Operation(summary = "Update Bid Status", description = "Updates status of a bid (e.g., ACCEPTED or REJECTED by client).")
    public ResponseEntity<ApiResponse<BidResponse>> updateBidStatus(
            @PathVariable("bidId") UUID bidId,
            @Valid @RequestBody BidStatusUpdateRequest request) {
        BidResponse response = bidService.updateBidStatus(bidId, request);
        return ResponseEntity.ok(ApiResponse.success("Bid status updated successfully.", response));
    }

    @DeleteMapping("/{bidId}")
    @Operation(summary = "Withdraw Proposal Bid", description = "Withdraws a proposal bid previously submitted by the freelancer.")
    public ResponseEntity<ApiResponse<Void>> withdrawBid(
            @PathVariable("bidId") UUID bidId,
            @RequestHeader("X-User-Id") String userIdStr) {
        UUID freelancerId = UUID.fromString(userIdStr);
        bidService.withdrawBid(bidId, freelancerId);
        return ResponseEntity.ok(ApiResponse.success("Proposal bid withdrawn successfully.", null));
    }
}
