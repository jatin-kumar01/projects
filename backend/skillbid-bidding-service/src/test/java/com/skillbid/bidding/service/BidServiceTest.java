package com.skillbid.bidding.service;

import com.skillbid.bidding.dto.request.BidCreateRequest;
import com.skillbid.bidding.dto.response.BidResponse;
import com.skillbid.bidding.entity.BidEntity;
import com.skillbid.bidding.entity.BidStatus;
import com.skillbid.bidding.repository.BidRepository;
import com.skillbid.bidding.service.impl.BidServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.math.BigDecimal;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

class BidServiceTest {

    @Mock
    private BidRepository bidRepository;

    @InjectMocks
    private BidServiceImpl bidService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void shouldSubmitBid() {
        UUID freelancerId = UUID.randomUUID();
        UUID projectId = UUID.randomUUID();
        BidCreateRequest request = new BidCreateRequest(projectId, new BigDecimal("2000.00"), 14, "Cover letter pitch");

        BidEntity savedEntity = BidEntity.builder()
                .id(UUID.randomUUID())
                .projectId(projectId)
                .freelancerId(freelancerId)
                .amount(new BigDecimal("2000.00"))
                .deliveryDays(14)
                .coverLetter("Cover letter pitch")
                .status(BidStatus.PROPOSED)
                .build();

        when(bidRepository.existsByProjectIdAndFreelancerId(projectId, freelancerId)).thenReturn(false);
        when(bidRepository.save(any(BidEntity.class))).thenReturn(savedEntity);

        BidResponse response = bidService.submitBid(freelancerId, request);

        assertNotNull(response);
        assertEquals(new BigDecimal("2000.00"), response.amount());
        assertEquals(BidStatus.PROPOSED, response.status());
    }
}
