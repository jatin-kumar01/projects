package com.skillbid.profile.controller;

import com.skillbid.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
@Tag(name = "User Account & Settings API", description = "Endpoints for generic user profile details, avatar uploads, and settings preferences")
public class UserController {

    @GetMapping("/{userId}")
    @Operation(summary = "Get User Profile", description = "Retrieves user account profile details.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getProfile(@PathVariable("userId") UUID userId) {
        Map<String, Object> profile = new HashMap<>();
        profile.put("id", userId.toString());
        profile.put("email", "user@skillbid.com");
        profile.put("fullName", "User Account");
        profile.put("avatar", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80");
        return ResponseEntity.ok(ApiResponse.success("User profile retrieved successfully.", profile));
    }

    @PutMapping("/{userId}")
    @Operation(summary = "Update User Profile", description = "Updates user account profile details.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateProfile(
            @PathVariable("userId") UUID userId,
            @RequestBody Map<String, Object> profileData) {
        Map<String, Object> updated = new HashMap<>(profileData);
        updated.put("id", userId.toString());
        return ResponseEntity.ok(ApiResponse.success("User profile updated successfully.", updated));
    }

    @PostMapping("/{userId}/avatar")
    @Operation(summary = "Upload Profile Avatar Picture", description = "Uploads a new avatar image for the user account.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> uploadAvatar(
            @PathVariable("userId") UUID userId,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        Map<String, Object> res = new HashMap<>();
        res.put("userId", userId.toString());
        res.put("avatarUrl", "/files/avatars/" + (file != null ? file.getOriginalFilename() : "avatar.png"));
        return ResponseEntity.ok(ApiResponse.success("Profile avatar uploaded successfully.", res));
    }

    @GetMapping("/{userId}/settings")
    @Operation(summary = "Get User Account Settings", description = "Retrieves user settings and notification preferences.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getSettings(@PathVariable("userId") UUID userId) {
        Map<String, Object> settings = new HashMap<>();
        settings.put("notificationsEnabled", true);
        settings.put("emailAlerts", true);
        settings.put("twoFactorAuth", false);
        settings.put("darkMode", true);
        settings.put("language", "en");
        return ResponseEntity.ok(ApiResponse.success("User settings retrieved successfully.", settings));
    }

    @PutMapping("/{userId}/settings")
    @Operation(summary = "Update User Account Settings", description = "Updates user settings and notification preferences.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateSettings(
            @PathVariable("userId") UUID userId,
            @RequestBody Map<String, Object> settings) {
        return ResponseEntity.ok(ApiResponse.success("User settings updated successfully.", settings));
    }

    @GetMapping("/{userId}/reviews")
    @Operation(summary = "Get User Reviews", description = "Retrieves feedback and ratings for the user.")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getReviews(@PathVariable("userId") UUID userId) {
        return ResponseEntity.ok(ApiResponse.success("User reviews retrieved successfully.", new ArrayList<>()));
    }
}
