package com.skillbid.chat.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillbid.chat.dto.request.ChatMessageRequest;
import com.skillbid.chat.dto.response.ChatMessageResponse;
import com.skillbid.chat.service.ChatService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = ChatController.class)
@AutoConfigureMockMvc(addFilters = false)
class ChatControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private ChatService chatService;

    @Test
    void shouldSendMessageSuccessfully() throws Exception {
        UUID senderId = UUID.randomUUID();
        UUID recipientId = UUID.randomUUID();
        UUID projectId = UUID.randomUUID();

        ChatMessageRequest request = new ChatMessageRequest(projectId, recipientId, "Hello project team!");
        ChatMessageResponse response = new ChatMessageResponse(UUID.randomUUID(), projectId, senderId, recipientId, "Hello project team!", false, Instant.now());

        when(chatService.sendMessage(eq(senderId), any(ChatMessageRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/chat")
                        .header("X-User-Id", senderId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.content").value("Hello project team!"));
    }

    @Test
    void shouldGetProjectMessages() throws Exception {
        UUID projectId = UUID.randomUUID();
        ChatMessageResponse response = new ChatMessageResponse(UUID.randomUUID(), projectId, UUID.randomUUID(), UUID.randomUUID(), "Project update details", false, Instant.now());

        when(chatService.getProjectMessages(projectId)).thenReturn(List.of(response));

        mockMvc.perform(get("/api/v1/chat/project/" + projectId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].content").value("Project update details"));
    }
}
