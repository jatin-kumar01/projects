package com.skillbid.chat.service.impl;

import com.skillbid.chat.dto.request.ChatMessageRequest;
import com.skillbid.chat.dto.response.ChatMessageResponse;
import com.skillbid.chat.entity.ChatMessageEntity;
import com.skillbid.chat.repository.ChatMessageRepository;
import com.skillbid.chat.service.ChatService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ChatServiceImpl implements ChatService {

    private final ChatMessageRepository chatMessageRepository;

    @Override
    @Transactional
    public ChatMessageResponse sendMessage(UUID senderId, ChatMessageRequest request) {
        ChatMessageEntity entity = ChatMessageEntity.builder()
                .projectId(request.projectId())
                .senderId(senderId)
                .recipientId(request.recipientId())
                .content(request.content())
                .isRead(false)
                .build();

        ChatMessageEntity saved = chatMessageRepository.save(entity);
        log.info("Saved Chat Message ID: {} for Project ID: {}", saved.getId(), request.projectId());
        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ChatMessageResponse> getProjectMessages(UUID projectId) {
        return chatMessageRepository.findByProjectIdOrderByCreatedAtAsc(projectId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    private ChatMessageResponse mapToResponse(ChatMessageEntity entity) {
        return new ChatMessageResponse(
                entity.getId(),
                entity.getProjectId(),
                entity.getSenderId(),
                entity.getRecipientId(),
                entity.getContent(),
                entity.getIsRead(),
                entity.getCreatedAt()
        );
    }
}
