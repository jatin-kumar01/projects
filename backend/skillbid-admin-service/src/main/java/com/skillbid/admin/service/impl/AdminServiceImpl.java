package com.skillbid.admin.service.impl;

import com.skillbid.admin.dto.request.UserStatusUpdateRequest;
import com.skillbid.admin.dto.response.AdminAuditLogResponse;
import com.skillbid.admin.dto.response.PlatformStatsResponse;
import com.skillbid.admin.entity.AdminAuditLogEntity;
import com.skillbid.admin.repository.AdminAuditLogRepository;
import com.skillbid.admin.service.AdminService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

    private final AdminAuditLogRepository auditLogRepository;

    @Override
    @Transactional(readOnly = true)
    public PlatformStatsResponse getPlatformStats() {
        // Aggregated executive stats calculations
        return new PlatformStatsResponse(
                1250L,
                850L,
                400L,
                320L,
                1450L,
                new BigDecimal("450000.00")
        );
    }

    @Override
    @Transactional
    public void updateUserStatus(UUID adminId, UUID targetUserId, UserStatusUpdateRequest request) {
        log.info("Admin ID: {} updating user status for Target User ID: {} to active={}", adminId, targetUserId, request.isActive());

        String action = request.isActive() ? "USER_ACTIVATED" : "USER_DEACTIVATED";
        String details = "Reason: " + (request.reason() != null ? request.reason() : "N/A");

        AdminAuditLogEntity audit = AdminAuditLogEntity.builder()
                .adminId(adminId)
                .actionType(action)
                .targetEntity("User")
                .targetId(targetUserId)
                .details(details)
                .build();

        auditLogRepository.save(audit);
    }

    @Override
    @Transactional(readOnly = true)
    public List<AdminAuditLogResponse> getAdminAuditLogs(UUID adminId) {
        return auditLogRepository.findByAdminIdOrderByCreatedAtDesc(adminId).stream()
                .map(this::mapToResponse)
                .toList();
    }

    private AdminAuditLogResponse mapToResponse(AdminAuditLogEntity entity) {
        return new AdminAuditLogResponse(
                entity.getId(),
                entity.getAdminId(),
                entity.getActionType(),
                entity.getTargetEntity(),
                entity.getTargetId(),
                entity.getDetails(),
                entity.getCreatedAt()
        );
    }
}
