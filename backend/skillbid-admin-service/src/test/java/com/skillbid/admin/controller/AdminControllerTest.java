package com.skillbid.admin.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillbid.admin.dto.request.UserStatusUpdateRequest;
import com.skillbid.admin.dto.response.PlatformStatsResponse;
import com.skillbid.admin.service.AdminService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = AdminController.class)
@AutoConfigureMockMvc(addFilters = false)
class AdminControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private AdminService adminService;

    @Test
    void shouldGetPlatformStatsSuccessfully() throws Exception {
        PlatformStatsResponse stats = new PlatformStatsResponse(1000L, 700L, 300L, 250L, 1100L, new BigDecimal("350000.00"));
        when(adminService.getPlatformStats()).thenReturn(stats);

        mockMvc.perform(get("/api/v1/admin/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.totalUsers").value(1000));
    }

    @Test
    void shouldUpdateUserStatus() throws Exception {
        UUID adminId = UUID.randomUUID();
        UUID targetUserId = UUID.randomUUID();
        UserStatusUpdateRequest request = new UserStatusUpdateRequest(false, "Violation of terms");

        doNothing().when(adminService).updateUserStatus(eq(adminId), eq(targetUserId), any(UserStatusUpdateRequest.class));

        mockMvc.perform(patch("/api/v1/admin/users/" + targetUserId + "/status")
                        .header("X-User-Id", adminId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));
    }
}
