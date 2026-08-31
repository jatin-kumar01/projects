package com.skillbid.chat.service.impl;

import com.skillbid.chat.dto.request.ReviewCreateRequest;
import com.skillbid.chat.dto.response.ReviewResponse;
import com.skillbid.chat.entity.ReviewEntity;
import com.skillbid.chat.repository.ReviewRepository;
import com.skillbid.chat.service.ReviewService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository reviewRepository;

    @Override
    @Transactional
    public ReviewResponse submitReview(UUID reviewerId, ReviewCreateRequest request) {
        if (reviewRepository.existsByProjectIdAndReviewerId(request.projectId(), reviewerId)) {
            throw new IllegalArgumentException("You have already submitted a review for this completed project.");
        }

        ReviewEntity entity = ReviewEntity.builder()
                .projectId(request.projectId())
                .reviewerId(reviewerId)
                .revieweeId(request.revieweeId())
                .rating(request.rating())
                .comment(request.comment())
                .build();

        ReviewEntity saved = reviewRepository.save(entity);
        log.info("Submitted Review ID: {} for Project ID: {}", saved.getId(), request.projectId());
        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReviewResponse> getReviewsForUser(UUID userId) {
        return reviewRepository.findByRevieweeId(userId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    private ReviewResponse mapToResponse(ReviewEntity entity) {
        return new ReviewResponse(
                entity.getId(),
                entity.getProjectId(),
                entity.getReviewerId(),
                entity.getRevieweeId(),
                entity.getRating(),
                entity.getComment(),
                entity.getCreatedAt()
        );
    }
}
