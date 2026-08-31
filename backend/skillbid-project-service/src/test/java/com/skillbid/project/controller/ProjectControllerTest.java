package com.skillbid.project.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillbid.project.dto.request.ProjectCreateRequest;
import com.skillbid.project.dto.response.ProjectResponse;
import com.skillbid.project.entity.ProjectStatus;
import com.skillbid.project.service.ProjectService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = ProjectController.class)
@AutoConfigureMockMvc(addFilters = false)
class ProjectControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private ProjectService projectService;

    @Test
    void shouldCreateProjectSuccessfully() throws Exception {
        UUID clientId = UUID.randomUUID();
        Instant futureDeadline = Instant.now().plus(7, ChronoUnit.DAYS);
        ProjectCreateRequest request = new ProjectCreateRequest(
                "Build Microservice", "Description details", "Backend",
                new BigDecimal("1000.00"), new BigDecimal("3000.00"), futureDeadline, List.of("Java", "Spring Boot")
        );

        ProjectResponse response = new ProjectResponse(
                UUID.randomUUID(), clientId, "Build Microservice", "Description details", "Backend",
                new BigDecimal("1000.00"), new BigDecimal("3000.00"), futureDeadline, ProjectStatus.OPEN, List.of("Java", "Spring Boot"), Instant.now(), Instant.now()
        );

        when(projectService.createProject(eq(clientId), any(ProjectCreateRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/projects")
                        .header("X-User-Id", clientId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.title").value("Build Microservice"));
    }

    @Test
    void shouldGetProjectById() throws Exception {
        UUID projectId = UUID.randomUUID();
        ProjectResponse response = new ProjectResponse(
                projectId, UUID.randomUUID(), "React Dashboard", "Frontend job", "Frontend",
                new BigDecimal("500.00"), new BigDecimal("1500.00"), Instant.now().plus(5, ChronoUnit.DAYS), ProjectStatus.OPEN, List.of("React"), Instant.now(), Instant.now()
        );

        when(projectService.getProjectById(projectId)).thenReturn(response);

        mockMvc.perform(get("/api/v1/projects/" + projectId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.title").value("React Dashboard"));
    }

    @Test
    void shouldSearchProjects() throws Exception {
        ProjectResponse response = new ProjectResponse(
                UUID.randomUUID(), UUID.randomUUID(), "Python AI Model", "AI project", "AI/Data",
                new BigDecimal("2000.00"), new BigDecimal("5000.00"), Instant.now().plus(10, ChronoUnit.DAYS), ProjectStatus.OPEN, List.of("Python"), Instant.now(), Instant.now()
        );

        when(projectService.searchProjects(any(), any(), any(Pageable.class))).thenReturn(new PageImpl<>(List.of(response)));

        mockMvc.perform(get("/api/v1/projects?category=AI/Data"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content[0].title").value("Python AI Model"));
    }
}
