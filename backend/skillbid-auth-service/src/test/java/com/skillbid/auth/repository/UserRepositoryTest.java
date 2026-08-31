package com.skillbid.auth.repository;

import com.skillbid.auth.entity.UserEntity;
import com.skillbid.auth.entity.UserRole;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.TestPropertySource;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@TestPropertySource(properties = {
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.datasource.url=jdbc:h2:mem:auth_db_test;DB_CLOSE_DELAY=-1;MODE=PostgreSQL",
    "spring.datasource.driver-class-name=org.h2.Driver"
})
class UserRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private UserRepository userRepository;

    @Test
    void shouldSaveAndFindByEmail() {
        UserEntity user = UserEntity.builder()
                .email("freelancer.test@example.com")
                .passwordHash("hashedpassword123")
                .role(UserRole.ROLE_FREELANCER)
                .active(true)
                .build();

        entityManager.persistAndFlush(user);

        Optional<UserEntity> found = userRepository.findByEmail("freelancer.test@example.com");

        assertTrue(found.isPresent());
        assertEquals("freelancer.test@example.com", found.get().getEmail());
        assertEquals(UserRole.ROLE_FREELANCER, found.get().getRole());
        assertTrue(found.get().isActive());
    }

    @Test
    void shouldReturnTrueWhenEmailExists() {
        UserEntity user = UserEntity.builder()
                .email("client.test@example.com")
                .passwordHash("hashedpassword123")
                .role(UserRole.ROLE_CLIENT)
                .active(true)
                .build();

        entityManager.persistAndFlush(user);

        assertTrue(userRepository.existsByEmail("client.test@example.com"));
        assertFalse(userRepository.existsByEmail("nonexistent@example.com"));
    }

    @Test
    void shouldFindUsersByRoleAndActiveStatus() {
        UserEntity activeClient = UserEntity.builder()
                .email("client1@example.com")
                .passwordHash("hash")
                .role(UserRole.ROLE_CLIENT)
                .active(true)
                .build();

        UserEntity inactiveClient = UserEntity.builder()
                .email("client2@example.com")
                .passwordHash("hash")
                .role(UserRole.ROLE_CLIENT)
                .active(false)
                .build();

        entityManager.persist(activeClient);
        entityManager.persist(inactiveClient);
        entityManager.flush();

        List<UserEntity> activeClients = userRepository.findByRoleAndActive(UserRole.ROLE_CLIENT, true);

        assertEquals(1, activeClients.size());
        assertEquals("client1@example.com", activeClients.get(0).getEmail());
    }
}
