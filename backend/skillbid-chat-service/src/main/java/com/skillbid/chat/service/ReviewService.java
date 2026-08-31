package com.skillbid.chat.service;

import com.skillbid.chat.dto.request.ReviewCreateRequest;
import com.skillbid.chat.dto.response.ReviewResponse;

import java.util.List;
import java.util.UUID;

public interface ReviewService {
    ReviewResponse submitReview(UUID reviewerId, ReviewCreateRequest request);
    List<ReviewResponse> getReviewsForUser(UUID userId);
}
