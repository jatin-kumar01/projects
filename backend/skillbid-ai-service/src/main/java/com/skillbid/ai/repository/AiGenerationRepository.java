package com.skillbid.ai.repository;

import com.skillbid.ai.entity.AiGenerationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AiGenerationRepository extends JpaRepository<AiGenerationEntity, UUID> {
    List<AiGenerationEntity> findByUserIdOrderByCreatedAtDesc(UUID userId);
}
