package com.skillbid.review.service;

import com.skillbid.review.dto.ReviewRequest;
import com.skillbid.review.dto.ReviewResponse;
import com.skillbid.review.dto.UserRatingSummaryDto;
import com.skillbid.review.entity.Review;
import com.skillbid.review.exception.GlobalExceptionHandler.BadRequestException;
import com.skillbid.review.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;

    @Override
    @Transactional
    public ReviewResponse submitReview(Long reviewerId, ReviewRequest request) {
        if (reviewerId.equals(request.getReviewedUserId())) {
            throw new BadRequestException("You cannot write a review for yourself.");
        }

        if (reviewRepository.existsByProjectIdAndReviewerId(request.getProjectId(), reviewerId)) {
            throw new BadRequestException("You have already submitted a review for this project.");
        }

        Review review = Review.builder()
                .projectId(request.getProjectId())
                .reviewerId(reviewerId)
                .reviewedUserId(request.getReviewedUserId())
                .rating(request.getRating())
                .comment(request.getComment())
                .build();

        return mapToResponse(reviewRepository.save(review));
    }

    @Override
    @Transactional(readOnly = true)
    public UserRatingSummaryDto getUserReviews(Long userId) {
        List<ReviewResponse> reviews = reviewRepository.findByReviewedUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        Double avgRating = reviewRepository.getAverageRatingForUser(userId);
        Long count = reviewRepository.countReviewsForUser(userId);

        // Round to 1 decimal place if reviews exist
        Double roundedAvg = (avgRating != null) ? Math.round(avgRating * 10.0) / 10.0 : 0.0;

        return UserRatingSummaryDto.builder()
                .userId(userId)
                .averageRating(roundedAvg)
                .totalReviews(count != null ? count : 0L)
                .reviews(reviews)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReviewResponse> getProjectReviews(Long projectId) {
        return reviewRepository.findByProjectId(projectId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private ReviewResponse mapToResponse(Review review) {
        return ReviewResponse.builder()
                .id(review.getId())
                .projectId(review.getProjectId())
                .reviewerId(review.getReviewerId())
                .reviewedUserId(review.getReviewedUserId())
                .rating(review.getRating())
                .comment(review.getComment())
                .createdAt(review.getCreatedAt())
                .build();
    }
}
