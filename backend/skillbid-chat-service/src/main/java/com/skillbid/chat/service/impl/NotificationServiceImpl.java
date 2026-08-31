package com.skillbid.chat.service.impl;

import com.skillbid.chat.dto.response.NotificationResponse;
import com.skillbid.chat.entity.NotificationEntity;
import com.skillbid.chat.repository.NotificationRepository;
import com.skillbid.chat.service.NotificationService;
import com.skillbid.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;

    @Override
    @Transactional
    public NotificationResponse createNotification(UUID userId, String title, String message, String type) {
        NotificationEntity entity = NotificationEntity.builder()
                .userId(userId)
                .title(title)
                .message(message)
                .type(type)
                .isRead(false)
                .build();

        NotificationEntity saved = notificationRepository.save(entity);
        log.info("Created Notification ID: {} for User ID: {}", saved.getId(), userId);
        return mapToResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<NotificationResponse> getUserNotifications(UUID userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional
    public void markAsRead(UUID notificationId) {
        NotificationEntity entity = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Notification", "id", notificationId));
        entity.setIsRead(true);
        notificationRepository.save(entity);
    }

    private NotificationResponse mapToResponse(NotificationEntity entity) {
        return new NotificationResponse(
                entity.getId(),
                entity.getUserId(),
                entity.getTitle(),
                entity.getMessage(),
                entity.getType(),
                entity.getIsRead(),
                entity.getCreatedAt()
        );
    }
}
