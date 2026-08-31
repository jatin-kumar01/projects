package com.skillbid.profile.dto.response;

import com.skillbid.profile.entity.ProficiencyLevel;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.UUID;

@Schema(description = "Freelancer Skill Response Payload")
public record FreelancerSkillResponse(
        @Schema(description = "Skill ID", example = "c1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID skillId,

        @Schema(description = "Skill Name", example = "Spring Boot")
        String skillName,

        @Schema(description = "Skill Category", example = "Backend")
        String category,

        @Schema(description = "Proficiency level", example = "EXPERT")
        ProficiencyLevel proficiency,

        @Schema(description = "Years of experience", example = "4")
        Integer yearsExperience
) {}
