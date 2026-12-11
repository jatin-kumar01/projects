package com.skillbid.auth.controller;

import com.skillbid.auth.dto.StatusUpdateRequest;
import com.skillbid.auth.dto.UserResponse;
import com.skillbid.auth.entity.AccountStatus;
import com.skillbid.auth.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public class AdminController {

    private final UserService userService;

    @GetMapping("/users")
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/clients/pending")
    public ResponseEntity<List<UserResponse>> getPendingClients() {
        return ResponseEntity.ok(userService.getClientsByStatus(AccountStatus.PENDING));
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<UserResponse> updateUserStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request) {
        return ResponseEntity.ok(userService.updateUserStatus(id, request));
    }
}
