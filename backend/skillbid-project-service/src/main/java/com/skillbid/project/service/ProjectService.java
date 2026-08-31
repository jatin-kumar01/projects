package com.skillbid.project.service;

import com.skillbid.project.dto.request.ProjectCreateRequest;
import com.skillbid.project.dto.request.ProjectUpdateRequest;
import com.skillbid.project.dto.response.ProjectResponse;
import com.skillbid.project.entity.ProjectStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.UUID;

public interface ProjectService {
    ProjectResponse createProject(UUID clientId, ProjectCreateRequest request);
    ProjectResponse updateProject(UUID projectId, UUID clientId, ProjectUpdateRequest request);
    ProjectResponse getProjectById(UUID projectId);
    Page<ProjectResponse> searchProjects(String category, String query, Pageable pageable);
    List<ProjectResponse> getProjectsByClientId(UUID clientId);
    void deleteProject(UUID projectId, UUID clientId);
}
