package com.skillbid.chat.repository;

import com.skillbid.chat.entity.ChatMessageEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessageEntity, UUID> {
    List<ChatMessageEntity> findByProjectIdOrderByCreatedAtAsc(UUID projectId);
    List<ChatMessageEntity> findByRecipientIdAndIsReadFalse(UUID recipientId);
}
