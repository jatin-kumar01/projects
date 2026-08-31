package com.skillbid.admin.repository;

import com.skillbid.admin.entity.AdminAuditLogEntity;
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
    "spring.datasource.url=jdbc:h2:mem:admin_db_test;DB_CLOSE_DELAY=-1;MODE=PostgreSQL",
    "spring.datasource.driver-class-name=org.h2.Driver"
})
class AdminAuditLogRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private AdminAuditLogRepository repository;

    @Test
    void shouldSaveAndFindAuditLogsByAdminId() {
        UUID adminId = UUID.randomUUID();
        AdminAuditLogEntity log = AdminAuditLogEntity.builder()
                .adminId(adminId)
                .actionType("USER_DEACTIVATED")
                .targetEntity("User")
                .targetId(UUID.randomUUID())
                .details("Security policy enforcement")
                .build();

        entityManager.persistAndFlush(log);

        List<AdminAuditLogEntity> list = repository.findByAdminIdOrderByCreatedAtDesc(adminId);

        assertEquals(1, list.size());
        assertEquals("USER_DEACTIVATED", list.get(0).getActionType());
    }
}
