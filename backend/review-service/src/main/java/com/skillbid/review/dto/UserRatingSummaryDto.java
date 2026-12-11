package com.skillbid.review.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserRatingSummaryDto {

    private Long userId;
    private Double averageRating;
    private Long totalReviews;
    private List<ReviewResponse> reviews;
}
