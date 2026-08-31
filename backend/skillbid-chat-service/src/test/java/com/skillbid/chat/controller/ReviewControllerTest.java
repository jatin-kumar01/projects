package com.skillbid.chat.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillbid.chat.dto.request.ReviewCreateRequest;
import com.skillbid.chat.dto.response.ReviewResponse;
import com.skillbid.chat.service.ReviewService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = ReviewController.class)
@AutoConfigureMockMvc(addFilters = false)
class ReviewControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private ReviewService reviewService;

    @Test
    void shouldSubmitReviewSuccessfully() throws Exception {
        UUID reviewerId = UUID.randomUUID();
        UUID revieweeId = UUID.randomUUID();
        UUID projectId = UUID.randomUUID();

        ReviewCreateRequest request = new ReviewCreateRequest(projectId, revieweeId, 5, "Outstanding backend delivery!");
        ReviewResponse response = new ReviewResponse(UUID.randomUUID(), projectId, reviewerId, revieweeId, 5, "Outstanding backend delivery!", Instant.now());

        when(reviewService.submitReview(eq(reviewerId), any(ReviewCreateRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/reviews")
                        .header("X-User-Id", reviewerId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.rating").value(5));
    }
}
