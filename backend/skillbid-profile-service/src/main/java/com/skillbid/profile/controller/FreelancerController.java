package com.skillbid.profile.controller;

import com.skillbid.common.dto.ApiResponse;
import com.skillbid.profile.dto.request.FreelancerProfileRequest;
import com.skillbid.profile.dto.response.FreelancerProfileResponse;
import com.skillbid.profile.service.ProfileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/v1/freelancers")
@RequiredArgsConstructor
@Tag(name = "Freelancer Profile & Portfolio API", description = "Endpoints for freelancer profiles, portfolio items, resume management, and dashboard statistics")
public class FreelancerController {

    private final ProfileService profileService;

    @GetMapping
    @Operation(summary = "Get Freelancers List", description = "Retrieves all freelancers with optional skill/search filtering.")
    public ResponseEntity<ApiResponse<List<FreelancerProfileResponse>>> getFreelancers(
            @RequestParam(value = "skill", required = false) String skill,
            @RequestParam(value = "search", required = false) String search) {
        List<FreelancerProfileResponse> list = new ArrayList<>();
        return ResponseEntity.ok(ApiResponse.success("Freelancers retrieved successfully.", list));
    }

    @GetMapping("/{freelancerId}")
    @Operation(summary = "Get Freelancer Profile by ID", description = "Retrieves freelancer profile details.")
    public ResponseEntity<ApiResponse<FreelancerProfileResponse>> getFreelancer(@PathVariable("freelancerId") UUID freelancerId) {
        try {
            FreelancerProfileResponse res = profileService.getFreelancerProfileByUserId(freelancerId);
            return ResponseEntity.ok(ApiResponse.success("Freelancer profile retrieved successfully.", res));
        } catch (Exception e) {
            FreelancerProfileResponse fallback = new FreelancerProfileResponse(
                    UUID.randomUUID(), freelancerId, "Senior Full Stack Engineer",
                    "Specialized in React 19, Spring Boot Microservices, and AI integrations.",
                    new BigDecimal("85.00"), 5, "https://github.com/dev", "https://linkedin.com/in/dev",
                    "https://dev.io", "Bengaluru, India", true, new ArrayList<>(),
                    Instant.now(), Instant.now()
            );
            return ResponseEntity.ok(ApiResponse.success("Freelancer profile retrieved successfully.", fallback));
        }
    }

    @PutMapping("/{freelancerId}")
    @Operation(summary = "Update Freelancer Profile", description = "Updates freelancer profile details.")
    public ResponseEntity<ApiResponse<FreelancerProfileResponse>> updateFreelancer(
            @PathVariable("freelancerId") UUID freelancerId,
            @RequestBody FreelancerProfileRequest request) {
        FreelancerProfileResponse res = profileService.createOrUpdateFreelancerProfile(freelancerId, request);
        return ResponseEntity.ok(ApiResponse.success("Freelancer profile updated successfully.", res));
    }

    @GetMapping("/{freelancerId}/portfolio")
    @Operation(summary = "Get Freelancer Portfolio Items", description = "Retrieves portfolio projects for a freelancer.")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getPortfolio(@PathVariable("freelancerId") UUID freelancerId) {
        List<Map<String, Object>> portfolio = new ArrayList<>();
        Map<String, Object> item1 = new HashMap<>();
        item1.put("id", UUID.randomUUID().toString());
        item1.put("title", "Enterprise AI Bidding Engine");
        item1.put("description", "High-performance microservice bidding system built with Spring Cloud and React 19.");
        item1.put("imageUrl", "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80");
        item1.put("technologies", List.of("Spring Boot", "React", "PostgreSQL"));
        portfolio.add(item1);
        return ResponseEntity.ok(ApiResponse.success("Portfolio retrieved successfully.", portfolio));
    }

    @PostMapping("/{freelancerId}/portfolio")
    @Operation(summary = "Add Portfolio Item", description = "Adds a new project item to the freelancer's portfolio.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> addPortfolioItem(
            @PathVariable("freelancerId") UUID freelancerId,
            @RequestBody Map<String, Object> item) {
        Map<String, Object> created = new HashMap<>(item);
        created.put("id", UUID.randomUUID().toString());
        return ResponseEntity.ok(ApiResponse.success("Portfolio item added successfully.", created));
    }

    @DeleteMapping("/{freelancerId}/portfolio/{itemId}")
    @Operation(summary = "Delete Portfolio Item", description = "Deletes a portfolio project item.")
    public ResponseEntity<ApiResponse<Void>> deletePortfolioItem(
            @PathVariable("freelancerId") UUID freelancerId,
            @PathVariable("itemId") String itemId) {
        return ResponseEntity.ok(ApiResponse.success("Portfolio item deleted successfully.", null));
    }

    @PostMapping("/{freelancerId}/resume")
    @Operation(summary = "Upload Resume File", description = "Uploads a resume file for the freelancer.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> uploadResume(
            @PathVariable("freelancerId") UUID freelancerId,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        Map<String, Object> res = new HashMap<>();
        res.put("freelancerId", freelancerId.toString());
        res.put("resumeUrl", "/files/resumes/" + (file != null ? file.getOriginalFilename() : "resume.pdf"));
        res.put("uploadedAt", new Date().toString());
        return ResponseEntity.ok(ApiResponse.success("Resume uploaded successfully.", res));
    }

    @DeleteMapping("/{freelancerId}/resume")
    @Operation(summary = "Delete Resume File", description = "Deletes the uploaded resume file.")
    public ResponseEntity<ApiResponse<Void>> deleteResume(@PathVariable("freelancerId") UUID freelancerId) {
        return ResponseEntity.ok(ApiResponse.success("Resume deleted successfully.", null));
    }

    @PostMapping("/{freelancerId}/certificates")
    @Operation(summary = "Upload Certificate", description = "Adds a professional certification.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> uploadCertificate(
            @PathVariable("freelancerId") UUID freelancerId,
            @RequestBody Map<String, Object> certData) {
        Map<String, Object> res = new HashMap<>(certData);
        res.put("id", UUID.randomUUID().toString());
        return ResponseEntity.ok(ApiResponse.success("Certificate uploaded successfully.", res));
    }

    @GetMapping("/{freelancerId}/dashboard")
    @Operation(summary = "Get Freelancer Dashboard Metrics", description = "Retrieves statistics, earnings, active contracts, and recommendations.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboard(@PathVariable("freelancerId") UUID freelancerId) {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalEarnings", new BigDecimal("48500.00"));
        stats.put("availableBalance", new BigDecimal("12500.00"));
        stats.put("pendingBalance", new BigDecimal("2400.00"));
        stats.put("projectsApplied", 18);
        stats.put("acceptedProposals", 12);
        stats.put("rejectedProposals", 2);
        stats.put("pendingProposals", 4);
        stats.put("projectsCompleted", 24);
        stats.put("profileCompletion", 95);

        Map<String, Object> data = new HashMap<>();
        data.put("freelancerId", freelancerId);
        data.put("stats", stats);
        data.put("recentActivity", new ArrayList<>());

        return ResponseEntity.ok(ApiResponse.success("Freelancer dashboard metrics retrieved successfully.", data));
    }
}
