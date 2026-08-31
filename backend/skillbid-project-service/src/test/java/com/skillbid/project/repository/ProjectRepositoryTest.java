package com.skillbid.project.repository;

import com.skillbid.project.entity.ProjectEntity;
import com.skillbid.project.entity.ProjectStatus;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.test.context.TestPropertySource;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@TestPropertySource(properties = {
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.datasource.url=jdbc:h2:mem:project_db_test;DB_CLOSE_DELAY=-1;MODE=PostgreSQL",
    "spring.datasource.driver-class-name=org.h2.Driver"
})
class ProjectRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private ProjectRepository repository;

    @Test
    void shouldSaveAndSearchProjects() {
        UUID clientId = UUID.randomUUID();
        ProjectEntity project = ProjectEntity.builder()
                .clientId(clientId)
                .title("Full Stack Web Application")
                .description("Build React & Spring Boot app")
                .category("Web Development")
                .budgetMin(new BigDecimal("1500.00"))
                .budgetMax(new BigDecimal("4000.00"))
                .deadline(Instant.now().plus(14, ChronoUnit.DAYS))
                .status(ProjectStatus.OPEN)
                .build();

        entityManager.persistAndFlush(project);

        Page<ProjectEntity> result = repository.searchProjects("Web Development", "Full Stack", PageRequest.of(0, 10));

        assertEquals(1, result.getTotalElements());
        assertEquals("Full Stack Web Application", result.getContent().get(0).getTitle());
    }
}
