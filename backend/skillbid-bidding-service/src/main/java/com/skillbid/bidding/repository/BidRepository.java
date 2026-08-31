package com.skillbid.bidding.repository;

import com.skillbid.bidding.entity.BidEntity;
import com.skillbid.bidding.entity.BidStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface BidRepository extends JpaRepository<BidEntity, UUID> {
    List<BidEntity> findByProjectId(UUID projectId);
    List<BidEntity> findByFreelancerId(UUID freelancerId);
    Optional<BidEntity> findByProjectIdAndFreelancerId(UUID projectId, UUID freelancerId);
    boolean existsByProjectIdAndFreelancerId(UUID projectId, UUID freelancerId);
    List<BidEntity> findByProjectIdAndStatus(UUID projectId, BidStatus status);
}
