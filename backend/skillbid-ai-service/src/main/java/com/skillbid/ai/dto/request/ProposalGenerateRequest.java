package com.skillbid.ai.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

@Schema(description = "AI Proposal Generation Request Payload")
public record ProposalGenerateRequest(
        @Schema(description = "Project Title", example = "Build High-Performance Microservices Backend")
        @NotBlank(message = "Project title is required")
        String projectTitle,

        @Schema(description = "Detailed Project Specification")
        @NotBlank(message = "Project description is required")
        String projectDescription,

        @Schema(description = "Freelancer's Skills List", example = "[\"Java\", \"Spring Boot\", \"PostgreSQL\"]")
        @NotEmpty(message = "Freelancer skills are required")
        List<String> freelancerSkills
) {}
