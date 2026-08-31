package com.skillbid.chat.repository;

import com.skillbid.chat.entity.ReviewEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ReviewRepository extends JpaRepository<ReviewEntity, UUID> {
    List<ReviewEntity> findByRevieweeId(UUID revieweeId);
    boolean existsByProjectIdAndReviewerId(UUID projectId, UUID reviewerId);
}
