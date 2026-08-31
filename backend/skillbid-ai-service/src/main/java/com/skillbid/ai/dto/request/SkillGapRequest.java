package com.skillbid.ai.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

@Schema(description = "AI Skill Gap Analysis Request Payload")
public record SkillGapRequest(
        @Schema(description = "Project Required Skills", example = "[\"Java\", \"Spring Boot\", \"Kafka\", \"Docker\"]")
        @NotEmpty(message = "Required skills are required")
        List<String> requiredSkills,

        @Schema(description = "Freelancer Current Skills", example = "[\"Java\", \"Spring Boot\"]")
        @NotEmpty(message = "Freelancer skills are required")
        List<String> freelancerSkills
) {}
