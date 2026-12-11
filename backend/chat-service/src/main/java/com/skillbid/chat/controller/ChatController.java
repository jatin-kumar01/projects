package com.skillbid.chat.controller;

import com.skillbid.chat.dto.ChatMessageRequest;
import com.skillbid.chat.dto.ChatMessageResponse;
import com.skillbid.chat.security.UserPrincipal;
import com.skillbid.chat.service.ChatService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    @PostMapping("/send")
    public ResponseEntity<ChatMessageResponse> sendMessage(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody ChatMessageRequest request) {
        return new ResponseEntity<>(chatService.sendMessage(principal.getId(), request), HttpStatus.CREATED);
    }

    @GetMapping("/conversation")
    public ResponseEntity<List<ChatMessageResponse>> getConversation(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam Long projectId,
            @RequestParam Long otherUserId) {
        return ResponseEntity.ok(chatService.getConversation(projectId, principal.getId(), otherUserId));
    }
}
