package com.skillbid.chat.repository;

import com.skillbid.chat.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {

    @Query("SELECT m FROM ChatMessage m WHERE m.projectId = :projectId AND " +
           "((m.senderId = :userOne AND m.receiverId = :userTwo) OR " +
           "(m.senderId = :userTwo AND m.receiverId = :userOne)) " +
           "ORDER BY m.sentAt ASC")
    List<ChatMessage> findConversation(
            @Param("projectId") Long projectId,
            @Param("userOne") Long userOne,
            @Param("userTwo") Long userTwo
    );

    List<ChatMessage> findByProjectIdOrderBySentAtAsc(Long projectId);
}
