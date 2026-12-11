package com.skillbid.chat.service;

import com.skillbid.chat.dto.ChatMessageRequest;
import com.skillbid.chat.dto.ChatMessageResponse;

import java.util.List;

public interface ChatService {
    ChatMessageResponse sendMessage(Long senderId, ChatMessageRequest request);
    List<ChatMessageResponse> getConversation(Long projectId, Long userOne, Long userTwo);
}
