package com.skillbid.auth.controller;

import com.skillbid.auth.dto.ClientProfileDto;
import com.skillbid.auth.dto.FreelancerProfileDto;
import com.skillbid.auth.dto.UserResponse;
import com.skillbid.auth.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(userService.getCurrentUser(userDetails.getUsername()));
    }

    @GetMapping("/freelancers/{id}")
    public ResponseEntity<FreelancerProfileDto> getFreelancerProfile(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getFreelancerProfile(id));
    }

    @PutMapping("/freelancers/me")
    @PreAuthorize("hasAuthority('ROLE_FREELANCER')")
    public ResponseEntity<FreelancerProfileDto> updateFreelancerProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody FreelancerProfileDto dto) {
        return ResponseEntity.ok(userService.updateFreelancerProfile(userDetails.getUsername(), dto));
    }

    @GetMapping("/clients/{id}")
    public ResponseEntity<ClientProfileDto> getClientProfile(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getClientProfile(id));
    }

    @PutMapping("/clients/me")
    @PreAuthorize("hasAuthority('ROLE_CLIENT')")
    public ResponseEntity<ClientProfileDto> updateClientProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody ClientProfileDto dto) {
        return ResponseEntity.ok(userService.updateClientProfile(userDetails.getUsername(), dto));
    }
}
