package com.skillbid.profile.repository;

import com.skillbid.profile.entity.FreelancerProfileEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface FreelancerProfileRepository extends JpaRepository<FreelancerProfileEntity, UUID> {
    Optional<FreelancerProfileEntity> findByUserId(UUID userId);
    boolean existsByUserId(UUID userId);
}
