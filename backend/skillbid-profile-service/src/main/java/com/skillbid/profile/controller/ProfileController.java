package com.skillbid.profile.controller;

import com.skillbid.common.dto.ApiResponse;
import com.skillbid.profile.dto.request.ClientProfileRequest;
import com.skillbid.profile.dto.request.FreelancerProfileRequest;
import com.skillbid.profile.dto.response.ClientProfileResponse;
import com.skillbid.profile.dto.response.FreelancerProfileResponse;
import com.skillbid.profile.dto.response.SkillResponse;
import com.skillbid.profile.service.ProfileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/profiles")
@RequiredArgsConstructor
@Tag(name = "User Profile & Skill Graph API", description = "Endpoints for Freelancer & Client profiles and skill catalog management")
public class ProfileController {

    private final ProfileService profileService;

    @PostMapping("/freelancer")
    @Operation(summary = "Create or Update Freelancer Profile", description = "Creates or updates the authenticated freelancer's profile and assigned skills.")
    public ResponseEntity<ApiResponse<FreelancerProfileResponse>> updateFreelancerProfile(
            @RequestHeader("X-User-Id") String userIdStr,
            @Valid @RequestBody FreelancerProfileRequest request) {
        UUID userId = UUID.fromString(userIdStr);
        FreelancerProfileResponse response = profileService.createOrUpdateFreelancerProfile(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Freelancer profile updated successfully.", response));
    }

    @GetMapping("/freelancer/{userId}")
    @Operation(summary = "Get Freelancer Profile by User ID", description = "Retrieves public freelancer profile and skill graph by user ID.")
    public ResponseEntity<ApiResponse<FreelancerProfileResponse>> getFreelancerProfile(
            @PathVariable("userId") UUID userId) {
        FreelancerProfileResponse response = profileService.getFreelancerProfileByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success("Freelancer profile retrieved successfully.", response));
    }

    @PostMapping("/client")
    @Operation(summary = "Create or Update Client Company Profile", description = "Creates or updates the authenticated client's company profile.")
    public ResponseEntity<ApiResponse<ClientProfileResponse>> updateClientProfile(
            @RequestHeader("X-User-Id") String userIdStr,
            @Valid @RequestBody ClientProfileRequest request) {
        UUID userId = UUID.fromString(userIdStr);
        ClientProfileResponse response = profileService.createOrUpdateClientProfile(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Client profile updated successfully.", response));
    }

    @GetMapping("/client/{userId}")
    @Operation(summary = "Get Client Profile by User ID", description = "Retrieves client company profile by user ID.")
    public ResponseEntity<ApiResponse<ClientProfileResponse>> getClientProfile(
            @PathVariable("userId") UUID userId) {
        ClientProfileResponse response = profileService.getClientProfileByUserId(userId);
        return ResponseEntity.ok(ApiResponse.success("Client profile retrieved successfully.", response));
    }

    @GetMapping("/skills")
    @Operation(summary = "Get Standardized Skill Catalog", description = "Retrieves all available standardized skills across categories.")
    public ResponseEntity<ApiResponse<List<SkillResponse>>> getSkills() {
        List<SkillResponse> skills = profileService.getAllCatalogSkills();
        return ResponseEntity.ok(ApiResponse.success("Skill catalog retrieved successfully.", skills));
    }
}
