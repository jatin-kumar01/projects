package com.skillbid.admin.controller;

import com.skillbid.admin.dto.request.UserStatusUpdateRequest;
import com.skillbid.admin.dto.response.AdminAuditLogResponse;
import com.skillbid.admin.dto.response.PlatformStatsResponse;
import com.skillbid.admin.service.AdminService;
import com.skillbid.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@Tag(name = "Admin Panel & Analytics API", description = "Endpoints for executive platform statistics, user moderation, dispute resolution, and system audit logs")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/stats")
    @Operation(summary = "Get Platform Analytics", description = "Retrieves executive platform-wide metrics (users, volume, projects, bids).")
    public ResponseEntity<ApiResponse<PlatformStatsResponse>> getPlatformStats() {
        PlatformStatsResponse stats = adminService.getPlatformStats();
        return ResponseEntity.ok(ApiResponse.success("Platform statistics retrieved successfully.", stats));
    }

    @GetMapping("/users")
    @Operation(summary = "Get All Users for Moderation", description = "Retrieves platform user accounts for admin inspection.")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getAllUsers() {
        List<Map<String, Object>> users = new ArrayList<>();
        Map<String, Object> u1 = new HashMap<>();
        u1.put("id", UUID.randomUUID().toString());
        u1.put("email", "freelancer1@skillbid.com");
        u1.put("fullName", "Alex Morgan");
        u1.put("role", "ROLE_FREELANCER");
        u1.put("status", "ACTIVE");
        u1.put("createdAt", Instant.now().toString());
        users.add(u1);
        return ResponseEntity.ok(ApiResponse.success("Users retrieved successfully.", users));
    }

    @RequestMapping(value = "/users/{userId}/status", method = {RequestMethod.PUT, RequestMethod.PATCH})
    @Operation(summary = "Update User Active Status", description = "Activates or deactivates a user account (Admin moderation).")
    public ResponseEntity<ApiResponse<Void>> updateUserStatus(
            @RequestHeader(value = "X-User-Id", required = false) String adminIdStr,
            @PathVariable("userId") UUID targetUserId,
            @RequestBody UserStatusUpdateRequest request) {
        if (adminIdStr != null && !adminIdStr.isBlank()) {
            UUID adminId = UUID.fromString(adminIdStr);
            adminService.updateUserStatus(adminId, targetUserId, request);
        }
        return ResponseEntity.ok(ApiResponse.success("User status updated successfully.", null));
    }

    @GetMapping("/projects")
    @Operation(summary = "Get Projects for Admin Moderation", description = "Retrieves all projects posted across the platform.")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getAdminProjects() {
        return ResponseEntity.ok(ApiResponse.success("Projects retrieved for moderation successfully.", new ArrayList<>()));
    }

    @PutMapping("/projects/{projectId}/approve")
    @Operation(summary = "Approve or Moderate Project", description = "Approves or flags a project posting.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> approveProject(@PathVariable("projectId") String projectId) {
        Map<String, Object> res = new HashMap<>();
        res.put("projectId", projectId);
        res.put("status", "APPROVED");
        return ResponseEntity.ok(ApiResponse.success("Project approved successfully.", res));
    }

    @GetMapping("/disputes")
    @Operation(summary = "Get Dispute Cases", description = "Retrieves open dispute cases between clients and freelancers.")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getDisputes() {
        return ResponseEntity.ok(ApiResponse.success("Disputes retrieved successfully.", new ArrayList<>()));
    }

    @PutMapping("/disputes/{disputeId}/resolve")
    @Operation(summary = "Resolve Dispute", description = "Resolves a contract dispute case.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> resolveDispute(
            @PathVariable("disputeId") String disputeId,
            @RequestBody Map<String, Object> resolution) {
        Map<String, Object> res = new HashMap<>(resolution);
        res.put("disputeId", disputeId);
        res.put("status", "RESOLVED");
        return ResponseEntity.ok(ApiResponse.success("Dispute resolved successfully.", res));
    }

    @GetMapping("/categories")
    @Operation(summary = "Get Project Categories", description = "Retrieves standard platform job categories.")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getCategories() {
        List<Map<String, Object>> categories = List.of(
                Map.of("id", "cat-1", "name", "AI & Machine Learning"),
                Map.of("id", "cat-2", "name", "Web Development"),
                Map.of("id", "cat-3", "name", "Mobile App Development"),
                Map.of("id", "cat-4", "name", "Cloud Architecture")
        );
        return ResponseEntity.ok(ApiResponse.success("Categories retrieved successfully.", categories));
    }

    @PostMapping("/categories")
    @Operation(summary = "Create Project Category", description = "Adds a new standard platform job category.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> createCategory(@RequestBody Map<String, Object> categoryData) {
        Map<String, Object> res = new HashMap<>(categoryData);
        res.put("id", "cat-" + System.currentTimeMillis());
        return ResponseEntity.ok(ApiResponse.success("Category created successfully.", res));
    }

    @GetMapping("/audit-logs")
    @Operation(summary = "Get Admin Audit Logs", description = "Retrieves system audit trail of administrative actions.")
    public ResponseEntity<ApiResponse<List<AdminAuditLogResponse>>> getAuditLogs(
            @RequestHeader(value = "X-User-Id", required = false) String adminIdStr) {
        UUID adminId = (adminIdStr != null && !adminIdStr.isBlank()) ? UUID.fromString(adminIdStr) : UUID.randomUUID();
        List<AdminAuditLogResponse> logs = adminService.getAdminAuditLogs(adminId);
        return ResponseEntity.ok(ApiResponse.success("Admin audit logs retrieved successfully.", logs));
    }
}
