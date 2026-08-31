package com.skillbid.chat.service;

import com.skillbid.chat.dto.response.NotificationResponse;

import java.util.List;
import java.util.UUID;

public interface NotificationService {
    NotificationResponse createNotification(UUID userId, String title, String message, String type);
    List<NotificationResponse> getUserNotifications(UUID userId);
    void markAsRead(UUID notificationId);
}
