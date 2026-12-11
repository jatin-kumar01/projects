package com.skillbid.review.service;

import com.skillbid.review.dto.ReviewRequest;
import com.skillbid.review.dto.ReviewResponse;
import com.skillbid.review.dto.UserRatingSummaryDto;

import java.util.List;

public interface ReviewService {
    ReviewResponse submitReview(Long reviewerId, ReviewRequest request);
    UserRatingSummaryDto getUserReviews(Long userId);
    List<ReviewResponse> getProjectReviews(Long projectId);
}
