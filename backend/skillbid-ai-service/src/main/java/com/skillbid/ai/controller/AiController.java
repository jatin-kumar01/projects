package com.skillbid.ai.controller;

import com.skillbid.ai.dto.request.ProposalGenerateRequest;
import com.skillbid.ai.dto.request.SkillGapRequest;
import com.skillbid.ai.dto.response.ProposalGenerateResponse;
import com.skillbid.ai.dto.response.SkillGapResponse;
import com.skillbid.ai.service.AiService;
import com.skillbid.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/ai")
@RequiredArgsConstructor
@Tag(name = "AI Engine API", description = "Endpoints for AI Proposal Generation and Skill Gap Analysis")
public class AiController {

    private final AiService aiService;

    @PostMapping("/generate-proposal")
    @Operation(summary = "AI Proposal Generator", description = "Generates a tailored proposal pitch based on project details and freelancer skills.")
    public ResponseEntity<ApiResponse<ProposalGenerateResponse>> generateProposal(
            @RequestHeader("X-User-Id") String userIdStr,
            @Valid @RequestBody ProposalGenerateRequest request) {
        UUID userId = UUID.fromString(userIdStr);
        ProposalGenerateResponse response = aiService.generateProposal(userId, request);
        return ResponseEntity.ok(ApiResponse.success("AI Proposal generated successfully.", response));
    }

    @PostMapping("/skill-gap-analysis")
    @Operation(summary = "AI Skill Gap Analysis", description = "Analyzes freelancer skill alignment against project requirements.")
    public ResponseEntity<ApiResponse<SkillGapResponse>> analyzeSkillGap(
            @RequestHeader("X-User-Id") String userIdStr,
            @Valid @RequestBody SkillGapRequest request) {
        UUID userId = UUID.fromString(userIdStr);
        SkillGapResponse response = aiService.analyzeSkillGap(userId, request);
        return ResponseEntity.ok(ApiResponse.success("Skill gap analysis completed successfully.", response));
    }
}
