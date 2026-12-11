package com.skillbid.chat.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChatMessageResponse {

    private Long id;
    private Long projectId;
    private Long senderId;
    private Long receiverId;
    private String content;
    private LocalDateTime sentAt;
}
