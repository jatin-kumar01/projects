package com.skillbid.chat.controller;

import com.skillbid.chat.dto.response.NotificationResponse;
import com.skillbid.chat.service.NotificationService;
import com.skillbid.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
@Tag(name = "Notifications API", description = "Endpoints for system notifications and alerts")
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping
    @Operation(summary = "Get User Notifications", description = "Retrieves all notifications for the authenticated user.")
    public ResponseEntity<ApiResponse<List<NotificationResponse>>> getNotifications(
            @RequestHeader(value = "X-User-Id", required = false) String userIdHeader,
            @RequestParam(value = "userId", required = false) String userIdParam) {
        String finalIdStr = (userIdHeader != null && !userIdHeader.isBlank()) ? userIdHeader : userIdParam;
        UUID userId = (finalIdStr != null && !finalIdStr.isBlank()) 
            ? UUID.fromString(finalIdStr) 
            : UUID.randomUUID();
        List<NotificationResponse> notifications = notificationService.getUserNotifications(userId);
        return ResponseEntity.ok(ApiResponse.success("Notifications retrieved successfully.", notifications));
    }

    @RequestMapping(value = "/{notificationId}/read", method = {RequestMethod.PUT, RequestMethod.PATCH})
    @Operation(summary = "Mark Notification as Read", description = "Marks a specific notification as read.")
    public ResponseEntity<ApiResponse<Void>> markAsRead(
            @PathVariable("notificationId") UUID notificationId) {
        notificationService.markAsRead(notificationId);
        return ResponseEntity.ok(ApiResponse.success("Notification marked as read.", null));
    }
}
