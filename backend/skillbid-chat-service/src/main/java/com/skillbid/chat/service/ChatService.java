package com.skillbid.chat.service;

import com.skillbid.chat.dto.request.ChatMessageRequest;
import com.skillbid.chat.dto.response.ChatMessageResponse;

import java.util.List;
import java.util.UUID;

public interface ChatService {
    ChatMessageResponse sendMessage(UUID senderId, ChatMessageRequest request);
    List<ChatMessageResponse> getProjectMessages(UUID projectId);
}
