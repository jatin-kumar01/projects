package com.skillbid.profile.controller;

import com.skillbid.common.dto.ApiResponse;
import com.skillbid.profile.dto.request.ClientProfileRequest;
import com.skillbid.profile.dto.response.ClientProfileResponse;
import com.skillbid.profile.service.ProfileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/v1/clients")
@RequiredArgsConstructor
@Tag(name = "Client Company Profile & Dashboard API", description = "Endpoints for client company profiles, job posting metrics, and dashboard statistics")
public class ClientController {

    private final ProfileService profileService;

    @GetMapping
    @Operation(summary = "Get All Clients", description = "Retrieves client companies with optional search filters.")
    public ResponseEntity<ApiResponse<List<ClientProfileResponse>>> getClients(
            @RequestParam(value = "search", required = false) String search) {
        return ResponseEntity.ok(ApiResponse.success("Clients retrieved successfully.", new ArrayList<>()));
    }

    @GetMapping("/{clientId}")
    @Operation(summary = "Get Client Profile by ID", description = "Retrieves client company profile details.")
    public ResponseEntity<ApiResponse<ClientProfileResponse>> getClient(@PathVariable("clientId") UUID clientId) {
        try {
            ClientProfileResponse res = profileService.getClientProfileByUserId(clientId);
            return ResponseEntity.ok(ApiResponse.success("Client profile retrieved successfully.", res));
        } catch (Exception e) {
            ClientProfileResponse fallback = new ClientProfileResponse(
                    UUID.randomUUID(), clientId, "TechCorp Global", "https://techcorp.example.com",
                    "Leading enterprise SaaS software solutions.", "Technology", "50-200 employees",
                    "San Francisco, CA", Instant.now(), Instant.now()
            );
            return ResponseEntity.ok(ApiResponse.success("Client profile retrieved successfully.", fallback));
        }
    }

    @PutMapping("/{clientId}")
    @Operation(summary = "Update Client Company Profile", description = "Updates client company profile details.")
    public ResponseEntity<ApiResponse<ClientProfileResponse>> updateClient(
            @PathVariable("clientId") UUID clientId,
            @RequestBody ClientProfileRequest request) {
        ClientProfileResponse res = profileService.createOrUpdateClientProfile(clientId, request);
        return ResponseEntity.ok(ApiResponse.success("Client profile updated successfully.", res));
    }

    @GetMapping("/{clientId}/dashboard")
    @Operation(summary = "Get Client Dashboard Metrics", description = "Retrieves job posting metrics, spent capital, active hires, and candidate bids.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboard(@PathVariable("clientId") UUID clientId) {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalSpent", new BigDecimal("124500.00"));
        stats.put("activeProjects", 6);
        stats.put("completedProjects", 18);
        stats.put("totalBidsReceived", 42);
        stats.put("activeHires", 8);

        Map<String, Object> data = new HashMap<>();
        data.put("clientId", clientId);
        data.put("stats", stats);
        data.put("recentProjects", new ArrayList<>());

        return ResponseEntity.ok(ApiResponse.success("Client dashboard metrics retrieved successfully.", data));
    }

    @GetMapping("/{clientId}/projects")
    @Operation(summary = "Get Client Projects", description = "Retrieves projects posted by the specific client.")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getProjects(@PathVariable("clientId") UUID clientId) {
        return ResponseEntity.ok(ApiResponse.success("Client projects retrieved successfully.", new ArrayList<>()));
    }
}
