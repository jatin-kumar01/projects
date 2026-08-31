package com.skillbid.project.service.impl;

import com.skillbid.common.exception.ResourceNotFoundException;
import com.skillbid.project.dto.request.ProjectCreateRequest;
import com.skillbid.project.dto.request.ProjectUpdateRequest;
import com.skillbid.project.dto.response.ProjectResponse;
import com.skillbid.project.entity.ProjectEntity;
import com.skillbid.project.entity.ProjectSkillEntity;
import com.skillbid.project.entity.ProjectStatus;
import com.skillbid.project.repository.ProjectRepository;
import com.skillbid.project.service.ProjectService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;

    @Override
    @Transactional
    public ProjectResponse createProject(UUID clientId, ProjectCreateRequest request) {
        ProjectEntity project = ProjectEntity.builder()
                .clientId(clientId)
                .title(request.title())
                .description(request.description())
                .category(request.category())
                .budgetMin(request.budgetMin())
                .budgetMax(request.budgetMax())
                .deadline(request.deadline())
                .status(ProjectStatus.OPEN)
                .build();

        if (request.requiredSkills() != null) {
            for (String skillName : request.requiredSkills()) {
                ProjectSkillEntity skillEntity = ProjectSkillEntity.builder()
                        .project(project)
                        .skillName(skillName)
                        .build();
                project.getRequiredSkills().add(skillEntity);
            }
        }

        ProjectEntity saved = projectRepository.save(project);
        log.info("Created Project ID: {} for Client ID: {}", saved.getId(), clientId);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public ProjectResponse updateProject(UUID projectId, UUID clientId, ProjectUpdateRequest request) {
        ProjectEntity project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));

        if (!project.getClientId().equals(clientId)) {
            throw new IllegalArgumentException("Unauthorized to modify project owned by another client.");
        }

        project.setTitle(request.title());
        project.setDescription(request.description());
        project.setCategory(request.category());
        project.setBudgetMin(request.budgetMin());
        project.setBudgetMax(request.budgetMax());
        project.setDeadline(request.deadline());
        project.setStatus(request.status());

        if (request.requiredSkills() != null) {
            project.getRequiredSkills().clear();
            for (String skillName : request.requiredSkills()) {
                ProjectSkillEntity skillEntity = ProjectSkillEntity.builder()
                        .project(project)
                        .skillName(skillName)
                        .build();
                project.getRequiredSkills().add(skillEntity);
            }
        }

        ProjectEntity updated = projectRepository.save(project);
        log.info("Updated Project ID: {}", projectId);
        return mapToResponse(updated);
    }

    @Override
    @Transactional(readOnly = true)
    public ProjectResponse getProjectById(UUID projectId) {
        ProjectEntity project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));
        return mapToResponse(project);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ProjectResponse> searchProjects(String category, String query, Pageable pageable) {
        String cleanCategory = (category != null && !category.isBlank()) ? category.trim() : null;
        String cleanQuery = (query != null && !query.isBlank()) ? query.trim() : null;

        Page<ProjectEntity> projectPage = projectRepository.searchProjects(cleanCategory, cleanQuery, pageable);
        return projectPage.map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectResponse> getProjectsByClientId(UUID clientId) {
        return projectRepository.findByClientId(clientId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional
    public void deleteProject(UUID projectId, UUID clientId) {
        ProjectEntity project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));

        if (!project.getClientId().equals(clientId)) {
            throw new IllegalArgumentException("Unauthorized to delete project owned by another client.");
        }

        projectRepository.delete(project);
        log.info("Deleted Project ID: {}", projectId);
    }

    private ProjectResponse mapToResponse(ProjectEntity entity) {
        List<String> skills = (entity.getRequiredSkills() != null)
                ? entity.getRequiredSkills().stream().map(ProjectSkillEntity::getSkillName).toList()
                : List.of();

        return new ProjectResponse(
                entity.getId(),
                entity.getClientId(),
                entity.getTitle(),
                entity.getDescription(),
                entity.getCategory(),
                entity.getBudgetMin(),
                entity.getBudgetMax(),
                entity.getDeadline(),
                entity.getStatus(),
                skills,
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }
}
