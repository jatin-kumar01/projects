package com.skillbid.ai.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;

@Schema(description = "AI Skill Gap Analysis Response Payload")
public record SkillGapResponse(
        @Schema(description = "Match Score Percentage (0-100)", example = "75")
        Integer matchPercentage,

        @Schema(description = "List of Matched Skills", example = "[\"Java\", \"Spring Boot\"]")
        List<String> matchedSkills,

        @Schema(description = "List of Missing Skills", example = "[\"Kafka\", \"Docker\"]")
        List<String> missingSkills,

        @Schema(description = "AI Recommendation Advice")
        String recommendation
) {}
