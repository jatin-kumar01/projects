package com.skillbid.auth.service;

import com.skillbid.auth.dto.NotificationCreateRequest;
import com.skillbid.auth.dto.NotificationResponse;

import java.util.List;

public interface NotificationService {

    NotificationResponse createNotification(NotificationCreateRequest request);

    List<NotificationResponse> getUserNotifications(Long userId);

    long getUnreadCount(Long userId);

    NotificationResponse markAsRead(Long notificationId, Long userId);
}
