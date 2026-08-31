package com.skillbid.profile.repository;

import com.skillbid.profile.entity.FreelancerProfileEntity;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.TestPropertySource;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@TestPropertySource(properties = {
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.datasource.url=jdbc:h2:mem:profile_db_test;DB_CLOSE_DELAY=-1;MODE=PostgreSQL",
    "spring.datasource.driver-class-name=org.h2.Driver"
})
class FreelancerProfileRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private FreelancerProfileRepository repository;

    @Test
    void shouldSaveAndFindByUserId() {
        UUID userId = UUID.randomUUID();
        FreelancerProfileEntity profile = FreelancerProfileEntity.builder()
                .userId(userId)
                .title("Senior Cloud Architect")
                .bio("Specialist in Kubernetes and Spring Cloud")
                .hourlyRate(new BigDecimal("100.00"))
                .experienceYears(8)
                .location("Remote")
                .available(true)
                .build();

        entityManager.persistAndFlush(profile);

        Optional<FreelancerProfileEntity> found = repository.findByUserId(userId);

        assertTrue(found.isPresent());
        assertEquals("Senior Cloud Architect", found.get().getTitle());
        assertEquals("Remote", found.get().getLocation());
    }
}
