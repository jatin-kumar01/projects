package com.skillbid.profile.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.UUID;

@Schema(description = "Standardized Skill Catalog Response Payload")
public record SkillResponse(
        @Schema(description = "Skill ID", example = "s1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID id,

        @Schema(description = "Skill Name", example = "Spring Boot")
        String name,

        @Schema(description = "Skill Domain Category", example = "Backend")
        String category
) {}
