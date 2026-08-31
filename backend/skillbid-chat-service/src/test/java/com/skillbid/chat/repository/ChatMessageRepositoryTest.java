package com.skillbid.chat.repository;

import com.skillbid.chat.entity.ChatMessageEntity;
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
    "spring.datasource.url=jdbc:h2:mem:chat_db_test;DB_CLOSE_DELAY=-1;MODE=PostgreSQL",
    "spring.datasource.driver-class-name=org.h2.Driver"
})
class ChatMessageRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private ChatMessageRepository repository;

    @Test
    void shouldSaveAndFindMessagesByProjectId() {
        UUID projectId = UUID.randomUUID();
        UUID senderId = UUID.randomUUID();
        UUID recipientId = UUID.randomUUID();

        ChatMessageEntity msg = ChatMessageEntity.builder()
                .projectId(projectId)
                .senderId(senderId)
                .recipientId(recipientId)
                .content("Project kick-off message")
                .isRead(false)
                .build();

        entityManager.persistAndFlush(msg);

        List<ChatMessageEntity> messages = repository.findByProjectIdOrderByCreatedAtAsc(projectId);

        assertEquals(1, messages.size());
        assertEquals("Project kick-off message", messages.get(0).getContent());
    }
}
