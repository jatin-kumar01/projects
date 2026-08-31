package com.skillbid.project.service;

import com.skillbid.project.dto.request.ProjectCreateRequest;
import com.skillbid.project.dto.response.ProjectResponse;
import com.skillbid.project.entity.ProjectEntity;
import com.skillbid.project.entity.ProjectStatus;
import com.skillbid.project.repository.ProjectRepository;
import com.skillbid.project.service.impl.ProjectServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

class ProjectServiceTest {

    @Mock
    private ProjectRepository projectRepository;

    @InjectMocks
    private ProjectServiceImpl projectService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void shouldCreateProject() {
        UUID clientId = UUID.randomUUID();
        Instant deadline = Instant.now().plus(7, ChronoUnit.DAYS);
        ProjectCreateRequest request = new ProjectCreateRequest(
                "API Gateway Integration", "Details", "Cloud",
                new BigDecimal("500.00"), new BigDecimal("1500.00"), deadline, List.of("Spring Cloud")
        );

        ProjectEntity savedEntity = ProjectEntity.builder()
                .id(UUID.randomUUID())
                .clientId(clientId)
                .title("API Gateway Integration")
                .description("Details")
                .category("Cloud")
                .budgetMin(new BigDecimal("500.00"))
                .budgetMax(new BigDecimal("1500.00"))
                .deadline(deadline)
                .status(ProjectStatus.OPEN)
                .requiredSkills(new ArrayList<>())
                .build();

        when(projectRepository.save(any(ProjectEntity.class))).thenReturn(savedEntity);

        ProjectResponse response = projectService.createProject(clientId, request);

        assertNotNull(response);
        assertEquals("API Gateway Integration", response.title());
        assertEquals(ProjectStatus.OPEN, response.status());
    }

    @Test
    void shouldGetProjectById() {
        UUID projectId = UUID.randomUUID();
        ProjectEntity entity = ProjectEntity.builder()
                .id(projectId)
                .clientId(UUID.randomUUID())
                .title("DevOps Pipeline Setup")
                .category("DevOps")
                .budgetMin(new BigDecimal("800.00"))
                .budgetMax(new BigDecimal("2000.00"))
                .status(ProjectStatus.OPEN)
                .requiredSkills(new ArrayList<>())
                .build();

        when(projectRepository.findById(projectId)).thenReturn(Optional.of(entity));

        ProjectResponse response = projectService.getProjectById(projectId);

        assertNotNull(response);
        assertEquals("DevOps Pipeline Setup", response.title());
    }
}
