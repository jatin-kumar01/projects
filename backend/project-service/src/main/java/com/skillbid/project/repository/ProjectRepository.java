package com.skillbid.project.repository;

import com.skillbid.project.entity.Project;
import com.skillbid.project.entity.ProjectStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findByClientId(Long clientId);

    List<Project> findByStatus(ProjectStatus status);

    @Query("SELECT p FROM Project p WHERE p.status = :status " +
           "AND (cast(:category as string) IS NULL OR LOWER(p.category) = LOWER(cast(:category as string))) " +
           "AND (cast(:keyword as string) IS NULL OR LOWER(p.title) LIKE LOWER(CONCAT('%', cast(:keyword as string), '%')) " +
           "     OR LOWER(p.description) LIKE LOWER(CONCAT('%', cast(:keyword as string), '%')))")
    List<Project> searchProjects(
            @Param("status") ProjectStatus status,
            @Param("category") String category,
            @Param("keyword") String keyword
    );
}
