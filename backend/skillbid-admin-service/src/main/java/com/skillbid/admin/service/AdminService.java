package com.skillbid.admin.service;

import com.skillbid.admin.dto.request.UserStatusUpdateRequest;
import com.skillbid.admin.dto.response.AdminAuditLogResponse;
import com.skillbid.admin.dto.response.PlatformStatsResponse;

import java.util.List;
import java.util.UUID;

public interface AdminService {
    PlatformStatsResponse getPlatformStats();
    void updateUserStatus(UUID adminId, UUID targetUserId, UserStatusUpdateRequest request);
    List<AdminAuditLogResponse> getAdminAuditLogs(UUID adminId);
}
