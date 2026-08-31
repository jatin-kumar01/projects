package com.skillbid.chat.controller;

import com.skillbid.chat.dto.request.ChatMessageRequest;
import com.skillbid.chat.dto.response.ChatMessageResponse;
import com.skillbid.chat.service.ChatService;
import com.skillbid.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/chat")
@RequiredArgsConstructor
@Tag(name = "Chat Messaging API", description = "Endpoints for project workspace 1-on-1 direct messaging")
public class ChatController {

    private final ChatService chatService;

    @PostMapping
    @Operation(summary = "Send Chat Message", description = "Sends a direct message within a project workspace.")
    public ResponseEntity<ApiResponse<ChatMessageResponse>> sendMessage(
            @RequestHeader("X-User-Id") String userIdStr,
            @Valid @RequestBody ChatMessageRequest request) {
        UUID senderId = UUID.fromString(userIdStr);
        ChatMessageResponse response = chatService.sendMessage(senderId, request);
        return new ResponseEntity<>(ApiResponse.success("Message sent successfully.", response), HttpStatus.CREATED);
    }

    @GetMapping("/project/{projectId}")
    @Operation(summary = "Get Project Workspace Messages", description = "Retrieves all chat messages for a project workspace.")
    public ResponseEntity<ApiResponse<List<ChatMessageResponse>>> getProjectMessages(
            @PathVariable("projectId") UUID projectId) {
        List<ChatMessageResponse> messages = chatService.getProjectMessages(projectId);
        return ResponseEntity.ok(ApiResponse.success("Project messages retrieved successfully.", messages));
    }
}
