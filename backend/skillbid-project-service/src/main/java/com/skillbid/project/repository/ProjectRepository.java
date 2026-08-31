package com.skillbid.project.repository;

import com.skillbid.project.entity.ProjectEntity;
import com.skillbid.project.entity.ProjectStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ProjectRepository extends JpaRepository<ProjectEntity, UUID> {
    Page<ProjectEntity> findByStatus(ProjectStatus status, Pageable pageable);
    List<ProjectEntity> findByClientId(UUID clientId);

    @Query("SELECT p FROM ProjectEntity p WHERE " +
           "(:category IS NULL OR :category = '' OR LOWER(p.category) = LOWER(:category)) AND " +
           "(:query IS NULL OR :query = '' OR LOWER(p.title) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', :query, '%')))")
    Page<ProjectEntity> searchProjects(@Param("category") String category, @Param("query") String query, Pageable pageable);
}
