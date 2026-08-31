package com.skillbid.ai.repository;

import com.skillbid.ai.entity.AiGenerationEntity;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.TestPropertySource;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@TestPropertySource(properties = {
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.datasource.url=jdbc:h2:mem:ai_db_test;DB_CLOSE_DELAY=-1;MODE=PostgreSQL",
    "spring.datasource.driver-class-name=org.h2.Driver"
})
class AiGenerationRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private AiGenerationRepository repository;

    @Test
    void shouldSaveAndFindAuditEntriesByUserId() {
        UUID userId = UUID.randomUUID();
        AiGenerationEntity audit = AiGenerationEntity.builder()
                .userId(userId)
                .featureType("PROPOSAL_GENERATOR")
                .inputPrompt("Project Pitch Prompt")
                .generatedOutput("Synthesized proposal letter")
                .build();

        entityManager.persistAndFlush(audit);

        List<AiGenerationEntity> list = repository.findByUserIdOrderByCreatedAtDesc(userId);

        assertEquals(1, list.size());
        assertEquals("PROPOSAL_GENERATOR", list.get(0).getFeatureType());
    }
}
