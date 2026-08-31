package com.skillbid.bidding.service.impl;

import com.skillbid.bidding.dto.request.BidCreateRequest;
import com.skillbid.bidding.dto.request.BidStatusUpdateRequest;
import com.skillbid.bidding.dto.response.BidResponse;
import com.skillbid.bidding.entity.BidEntity;
import com.skillbid.bidding.entity.BidStatus;
import com.skillbid.bidding.repository.BidRepository;
import com.skillbid.bidding.service.BidService;
import com.skillbid.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class BidServiceImpl implements BidService {

    private final BidRepository bidRepository;

    @Override
    @Transactional
    public BidResponse submitBid(UUID freelancerId, BidCreateRequest request) {
        if (bidRepository.existsByProjectIdAndFreelancerId(request.projectId(), freelancerId)) {
            throw new IllegalArgumentException("You have already submitted a proposal bid for this project.");
        }

        BidEntity bid = BidEntity.builder()
                .projectId(request.projectId())
                .freelancerId(freelancerId)
                .amount(request.amount())
                .deliveryDays(request.deliveryDays())
                .coverLetter(request.coverLetter())
                .status(BidStatus.PROPOSED)
                .build();

        BidEntity saved = bidRepository.save(bid);
        log.info("Submitted Bid ID: {} for Project ID: {} by Freelancer ID: {}", saved.getId(), request.projectId(), freelancerId);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public BidResponse updateBidStatus(UUID bidId, BidStatusUpdateRequest request) {
        BidEntity bid = bidRepository.findById(bidId)
                .orElseThrow(() -> new ResourceNotFoundException("Bid", "id", bidId));

        bid.setStatus(request.status());
        BidEntity updated = bidRepository.save(bid);
        log.info("Updated status for Bid ID: {} to {}", bidId, request.status());

        // If a bid is accepted, reject other proposed bids for the same project
        if (request.status() == BidStatus.ACCEPTED) {
            List<BidEntity> otherBids = bidRepository.findByProjectIdAndStatus(bid.getProjectId(), BidStatus.PROPOSED);
            for (BidEntity other : otherBids) {
                if (!other.getId().equals(bidId)) {
                    other.setStatus(BidStatus.REJECTED);
                    bidRepository.save(other);
                }
            }
        }

        return mapToResponse(updated);
    }

    @Override
    @Transactional(readOnly = true)
    public BidResponse getBidById(UUID bidId) {
        BidEntity bid = bidRepository.findById(bidId)
                .orElseThrow(() -> new ResourceNotFoundException("Bid", "id", bidId));
        return mapToResponse(bid);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidResponse> getBidsByProjectId(UUID projectId) {
        return bidRepository.findByProjectId(projectId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<BidResponse> getBidsByFreelancerId(UUID freelancerId) {
        return bidRepository.findByFreelancerId(freelancerId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional
    public void withdrawBid(UUID bidId, UUID freelancerId) {
        BidEntity bid = bidRepository.findById(bidId)
                .orElseThrow(() -> new ResourceNotFoundException("Bid", "id", bidId));

        if (!bid.getFreelancerId().equals(freelancerId)) {
            throw new IllegalArgumentException("Unauthorized to withdraw bid submitted by another freelancer.");
        }

        bid.setStatus(BidStatus.WITHDRAWN);
        bidRepository.save(bid);
        log.info("Withdrawn Bid ID: {}", bidId);
    }

    private BidResponse mapToResponse(BidEntity entity) {
        return new BidResponse(
                entity.getId(),
                entity.getProjectId(),
                entity.getFreelancerId(),
                entity.getAmount(),
                entity.getDeliveryDays(),
                entity.getCoverLetter(),
                entity.getStatus(),
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }
}
