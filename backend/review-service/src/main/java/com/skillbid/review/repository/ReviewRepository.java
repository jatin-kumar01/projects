package com.skillbid.review.repository;

import com.skillbid.review.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByReviewedUserId(Long reviewedUserId);

    List<Review> findByProjectId(Long projectId);

    boolean existsByProjectIdAndReviewerId(Long projectId, Long reviewerId);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.reviewedUserId = :userId")
    Double getAverageRatingForUser(@Param("userId") Long userId);

    @Query("SELECT COUNT(r) FROM Review r WHERE r.reviewedUserId = :userId")
    Long countReviewsForUser(@Param("userId") Long userId);
}
