package com.skillbid.chat.controller;

import com.skillbid.chat.dto.request.ReviewCreateRequest;
import com.skillbid.chat.dto.response.ReviewResponse;
import com.skillbid.chat.service.ReviewService;
import com.skillbid.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/reviews")
@RequiredArgsConstructor
@Tag(name = "Reviews & Ratings API", description = "Endpoints for project ratings, feedback, and user review scores")
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping
    @Operation(summary = "Submit Review", description = "Submits a rating and comment review for a completed project partner.")
    public ResponseEntity<ApiResponse<ReviewResponse>> submitReview(
            @RequestHeader("X-User-Id") String userIdStr,
            @Valid @RequestBody ReviewCreateRequest request) {
        UUID reviewerId = UUID.fromString(userIdStr);
        ReviewResponse response = reviewService.submitReview(reviewerId, request);
        return new ResponseEntity<>(ApiResponse.success("Review submitted successfully.", response), HttpStatus.CREATED);
    }

    @GetMapping("/user/{userId}")
    @Operation(summary = "Get User Reviews", description = "Retrieves all feedback ratings and reviews submitted for a user.")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getUserReviews(
            @PathVariable("userId") UUID userId) {
        List<ReviewResponse> reviews = reviewService.getReviewsForUser(userId);
        return ResponseEntity.ok(ApiResponse.success("User reviews retrieved successfully.", reviews));
    }
}
