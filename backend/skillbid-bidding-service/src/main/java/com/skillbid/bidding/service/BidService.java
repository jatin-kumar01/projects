package com.skillbid.bidding.service;

import com.skillbid.bidding.dto.request.BidCreateRequest;
import com.skillbid.bidding.dto.request.BidStatusUpdateRequest;
import com.skillbid.bidding.dto.response.BidResponse;

import java.util.List;
import java.util.UUID;

public interface BidService {
    BidResponse submitBid(UUID freelancerId, BidCreateRequest request);
    BidResponse updateBidStatus(UUID bidId, BidStatusUpdateRequest request);
    BidResponse getBidById(UUID bidId);
    List<BidResponse> getBidsByProjectId(UUID projectId);
    List<BidResponse> getBidsByFreelancerId(UUID freelancerId);
    void withdrawBid(UUID bidId, UUID freelancerId);
}
