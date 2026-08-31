package com.skillbid.bidding.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillbid.bidding.dto.request.BidCreateRequest;
import com.skillbid.bidding.dto.request.BidStatusUpdateRequest;
import com.skillbid.bidding.dto.response.BidResponse;
import com.skillbid.bidding.entity.BidStatus;
import com.skillbid.bidding.service.BidService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = BidController.class)
@AutoConfigureMockMvc(addFilters = false)
class BidControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private BidService bidService;

    @Test
    void shouldSubmitBidSuccessfully() throws Exception {
        UUID freelancerId = UUID.randomUUID();
        UUID projectId = UUID.randomUUID();
        BidCreateRequest request = new BidCreateRequest(projectId, new BigDecimal("1200.00"), 7, "Pitch details");
        BidResponse response = new BidResponse(UUID.randomUUID(), projectId, freelancerId, new BigDecimal("1200.00"), 7, "Pitch details", BidStatus.PROPOSED, Instant.now(), Instant.now());

        when(bidService.submitBid(eq(freelancerId), any(BidCreateRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/bids")
                        .header("X-User-Id", freelancerId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.amount").value(1200.00));
    }

    @Test
    void shouldGetBidsByProject() throws Exception {
        UUID projectId = UUID.randomUUID();
        BidResponse response = new BidResponse(UUID.randomUUID(), projectId, UUID.randomUUID(), new BigDecimal("1500.00"), 10, "Proposal cover letter", BidStatus.PROPOSED, Instant.now(), Instant.now());

        when(bidService.getBidsByProjectId(projectId)).thenReturn(List.of(response));

        mockMvc.perform(get("/api/v1/bids/project/" + projectId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].amount").value(1500.00));
    }

    @Test
    void shouldUpdateBidStatus() throws Exception {
        UUID bidId = UUID.randomUUID();
        BidStatusUpdateRequest request = new BidStatusUpdateRequest(BidStatus.ACCEPTED);
        BidResponse response = new BidResponse(bidId, UUID.randomUUID(), UUID.randomUUID(), new BigDecimal("1500.00"), 10, "Proposal cover letter", BidStatus.ACCEPTED, Instant.now(), Instant.now());

        when(bidService.updateBidStatus(eq(bidId), any(BidStatusUpdateRequest.class))).thenReturn(response);

        mockMvc.perform(patch("/api/v1/bids/" + bidId + "/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("ACCEPTED"));
    }
}
