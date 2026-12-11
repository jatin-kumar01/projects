package com.skillbid.project.service;

import com.skillbid.project.dto.ProjectRequest;
import com.skillbid.project.dto.ProjectResponse;
import com.skillbid.project.entity.ProjectStatus;

import java.util.List;

public interface ProjectService {
    ProjectResponse createProject(Long clientId, ProjectRequest request);
    ProjectResponse getProjectById(Long id);
    List<ProjectResponse> searchProjects(String category, String keyword);
    List<ProjectResponse> getProjectsByClient(Long clientId);
    ProjectResponse updateProject(Long projectId, Long clientId, ProjectRequest request);
    void deleteProject(Long projectId, Long clientId, boolean isAdmin);
    ProjectResponse updateProjectStatus(Long projectId, ProjectStatus status, Long freelancerId);
}
