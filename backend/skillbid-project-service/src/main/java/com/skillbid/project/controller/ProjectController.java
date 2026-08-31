package com.skillbid.project.controller;

import com.skillbid.common.dto.ApiResponse;
import com.skillbid.project.dto.request.ProjectCreateRequest;
import com.skillbid.project.dto.request.ProjectUpdateRequest;
import com.skillbid.project.dto.response.ProjectResponse;
import com.skillbid.project.service.ProjectService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/projects")
@RequiredArgsConstructor
@Tag(name = "Project Catalog & Search API", description = "Endpoints for creating, updating, searching, and managing project job postings")
public class ProjectController {

    private final ProjectService projectService;

    @PostMapping
    @Operation(summary = "Post New Project", description = "Creates and publishes a new project job posting for the authenticated client.")
    public ResponseEntity<ApiResponse<ProjectResponse>> createProject(
            @RequestHeader("X-User-Id") String userIdStr,
            @Valid @RequestBody ProjectCreateRequest request) {
        UUID clientId = UUID.fromString(userIdStr);
        ProjectResponse response = projectService.createProject(clientId, request);
        return new ResponseEntity<>(ApiResponse.success("Project created successfully.", response), HttpStatus.CREATED);
    }

    @PutMapping("/{projectId}")
    @Operation(summary = "Update Existing Project", description = "Updates details or status of an existing project posting.")
    public ResponseEntity<ApiResponse<ProjectResponse>> updateProject(
            @PathVariable("projectId") UUID projectId,
            @RequestHeader("X-User-Id") String userIdStr,
            @Valid @RequestBody ProjectUpdateRequest request) {
        UUID clientId = UUID.fromString(userIdStr);
        ProjectResponse response = projectService.updateProject(projectId, clientId, request);
        return ResponseEntity.ok(ApiResponse.success("Project updated successfully.", response));
    }

    @GetMapping("/{projectId}")
    @Operation(summary = "Get Project Details by ID", description = "Retrieves details and required skills for a specific project.")
    public ResponseEntity<ApiResponse<ProjectResponse>> getProjectById(
            @PathVariable("projectId") UUID projectId) {
        ProjectResponse response = projectService.getProjectById(projectId);
        return ResponseEntity.ok(ApiResponse.success("Project details retrieved successfully.", response));
    }

    @GetMapping
    @Operation(summary = "Search & Filter Open Projects Catalog", description = "Searches open projects with category, keyword query, and pagination.")
    public ResponseEntity<ApiResponse<Page<ProjectResponse>>> searchProjects(
            @RequestParam(value = "category", required = false) String category,
            @RequestParam(value = "query", required = false) String query,
            @RequestParam(value = "page", defaultValue = "0") int page,
            @RequestParam(value = "size", defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<ProjectResponse> projects = projectService.searchProjects(category, query, pageable);
        return ResponseEntity.ok(ApiResponse.success("Projects retrieved successfully.", projects));
    }

    @GetMapping("/client/me")
    @Operation(summary = "Get Current Client Projects", description = "Retrieves all project postings owned by the authenticated client.")
    public ResponseEntity<ApiResponse<List<ProjectResponse>>> getMyProjects(
            @RequestHeader("X-User-Id") String userIdStr) {
        UUID clientId = UUID.fromString(userIdStr);
        List<ProjectResponse> projects = projectService.getProjectsByClientId(clientId);
        return ResponseEntity.ok(ApiResponse.success("Client projects retrieved successfully.", projects));
    }

    @DeleteMapping("/{projectId}")
    @Operation(summary = "Delete Project", description = "Deletes a project job posting owned by the authenticated client.")
    public ResponseEntity<ApiResponse<Void>> deleteProject(
            @PathVariable("projectId") UUID projectId,
            @RequestHeader("X-User-Id") String userIdStr) {
        UUID clientId = UUID.fromString(userIdStr);
        projectService.deleteProject(projectId, clientId);
        return ResponseEntity.ok(ApiResponse.success("Project deleted successfully.", null));
    }
}
