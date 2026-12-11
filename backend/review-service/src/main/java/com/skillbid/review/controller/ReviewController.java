package com.skillbid.review.controller;

import com.skillbid.review.dto.ReviewRequest;
import com.skillbid.review.dto.ReviewResponse;
import com.skillbid.review.dto.UserRatingSummaryDto;
import com.skillbid.review.security.UserPrincipal;
import com.skillbid.review.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping
    public ResponseEntity<ReviewResponse> submitReview(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody ReviewRequest request) {
        return new ResponseEntity<>(reviewService.submitReview(principal.getId(), request), HttpStatus.CREATED);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<UserRatingSummaryDto> getUserReviews(@PathVariable Long userId) {
        return ResponseEntity.ok(reviewService.getUserReviews(userId));
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<ReviewResponse>> getProjectReviews(@PathVariable Long projectId) {
        return ResponseEntity.ok(reviewService.getProjectReviews(projectId));
    }
}
