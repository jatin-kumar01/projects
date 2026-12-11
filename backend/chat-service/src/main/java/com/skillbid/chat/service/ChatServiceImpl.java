package com.skillbid.chat.service;

import com.skillbid.chat.dto.ChatMessageRequest;
import com.skillbid.chat.dto.ChatMessageResponse;
import com.skillbid.chat.entity.ChatMessage;
import com.skillbid.chat.exception.GlobalExceptionHandler.BadRequestException;
import com.skillbid.chat.repository.ChatMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChatServiceImpl implements ChatService {

    private final ChatMessageRepository chatMessageRepository;

    @Override
    @Transactional
    public ChatMessageResponse sendMessage(Long senderId, ChatMessageRequest request) {
        if (senderId.equals(request.getReceiverId())) {
            throw new BadRequestException("Sender and receiver cannot be the same user.");
        }

        ChatMessage message = ChatMessage.builder()
                .projectId(request.getProjectId())
                .senderId(senderId)
                .receiverId(request.getReceiverId())
                .content(request.getContent())
                .build();

        return mapToResponse(chatMessageRepository.save(message));
    }

    @Override
    @Transactional(readOnly = true)
    public List<ChatMessageResponse> getConversation(Long projectId, Long userOne, Long userTwo) {
        return chatMessageRepository.findConversation(projectId, userOne, userTwo)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private ChatMessageResponse mapToResponse(ChatMessage message) {
        return ChatMessageResponse.builder()
                .id(message.getId())
                .projectId(message.getProjectId())
                .senderId(message.getSenderId())
                .receiverId(message.getReceiverId())
                .content(message.getContent())
                .sentAt(message.getSentAt())
                .build();
    }
}
