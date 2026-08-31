package com.skillbid.profile.repository;

import com.skillbid.profile.entity.SkillEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface SkillRepository extends JpaRepository<SkillEntity, UUID> {
    Optional<SkillEntity> findByNameIgnoreCase(String name);
    List<SkillEntity> findByCategory(String category);
}
