package com.skillbid.project.service;

import com.skillbid.project.dto.ProjectRequest;
import com.skillbid.project.dto.ProjectResponse;
import com.skillbid.project.entity.Project;
import com.skillbid.project.entity.ProjectStatus;
import com.skillbid.project.exception.GlobalExceptionHandler.*;
import com.skillbid.project.repository.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;

    @Override
    @Transactional
    public ProjectResponse createProject(Long clientId, ProjectRequest request) {
        if (request.getBudgetMin() > request.getBudgetMax()) {
            throw new BadRequestException("Minimum budget cannot exceed maximum budget.");
        }

        Project project = Project.builder()
                .clientId(clientId)
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .budgetMin(request.getBudgetMin())
                .budgetMax(request.getBudgetMax())
                .deadline(request.getDeadline())
                .requiredSkills(request.getRequiredSkills())
                .status(ProjectStatus.OPEN)
                .build();

        return mapToResponse(projectRepository.save(project));
    }

    @Override
    @Transactional(readOnly = true)
    public ProjectResponse getProjectById(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
        return mapToResponse(project);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectResponse> searchProjects(String category, String keyword) {
        return projectRepository.searchProjects(ProjectStatus.OPEN, category, keyword)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectResponse> getProjectsByClient(Long clientId) {
        return projectRepository.findByClientId(clientId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ProjectResponse updateProject(Long projectId, Long clientId, ProjectRequest request) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + projectId));

        if (!project.getClientId().equals(clientId)) {
            throw new ForbiddenException("You are not authorized to edit this project.");
        }

        if (project.getStatus() != ProjectStatus.OPEN) {
            throw new BadRequestException("Only OPEN projects can be edited.");
        }

        if (request.getBudgetMin() > request.getBudgetMax()) {
            throw new BadRequestException("Minimum budget cannot exceed maximum budget.");
        }

        project.setTitle(request.getTitle());
        project.setDescription(request.getDescription());
        project.setCategory(request.getCategory());
        project.setBudgetMin(request.getBudgetMin());
        project.setBudgetMax(request.getBudgetMax());
        project.setDeadline(request.getDeadline());
        project.setRequiredSkills(request.getRequiredSkills());

        return mapToResponse(projectRepository.save(project));
    }

    @Override
    @Transactional
    public void deleteProject(Long projectId, Long clientId, boolean isAdmin) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + projectId));

        if (!isAdmin && !project.getClientId().equals(clientId)) {
            throw new ForbiddenException("You are not authorized to delete this project.");
        }

        projectRepository.delete(project);
    }

    @Override
    @Transactional
    public ProjectResponse updateProjectStatus(Long projectId, ProjectStatus status, Long freelancerId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + projectId));

        project.setStatus(status);
        if (freelancerId != null) {
            project.setAcceptedFreelancerId(freelancerId);
        }

        return mapToResponse(projectRepository.save(project));
    }

    private ProjectResponse mapToResponse(Project project) {
        return ProjectResponse.builder()
                .id(project.getId())
                .clientId(project.getClientId())
                .title(project.getTitle())
                .description(project.getDescription())
                .category(project.getCategory())
                .budgetMin(project.getBudgetMin())
                .budgetMax(project.getBudgetMax())
                .deadline(project.getDeadline())
                .status(project.getStatus())
                .requiredSkills(project.getRequiredSkills())
                .acceptedFreelancerId(project.getAcceptedFreelancerId())
                .createdAt(project.getCreatedAt())
                .updatedAt(project.getUpdatedAt())
                .build();
    }
}
