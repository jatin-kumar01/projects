package com.skillbid.admin.service;

import com.skillbid.admin.dto.request.UserStatusUpdateRequest;
import com.skillbid.admin.dto.response.PlatformStatsResponse;
import com.skillbid.admin.entity.AdminAuditLogEntity;
import com.skillbid.admin.repository.AdminAuditLogRepository;
import com.skillbid.admin.service.impl.AdminServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class AdminServiceTest {

    @Mock
    private AdminAuditLogRepository auditLogRepository;

    @InjectMocks
    private AdminServiceImpl adminService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void shouldGetPlatformStats() {
        PlatformStatsResponse response = adminService.getPlatformStats();

        assertNotNull(response);
        assertEquals(1250L, response.totalUsers());
        assertEquals(320L, response.totalProjects());
    }

    @Test
    void shouldUpdateUserStatusAndCreateAuditLog() {
        UUID adminId = UUID.randomUUID();
        UUID targetUserId = UUID.randomUUID();
        UserStatusUpdateRequest request = new UserStatusUpdateRequest(true, "Reinstated");

        when(auditLogRepository.save(any(AdminAuditLogEntity.class))).thenAnswer(i -> i.getArgument(0));

        adminService.updateUserStatus(adminId, targetUserId, request);

        verify(auditLogRepository).save(any(AdminAuditLogEntity.class));
    }
}
