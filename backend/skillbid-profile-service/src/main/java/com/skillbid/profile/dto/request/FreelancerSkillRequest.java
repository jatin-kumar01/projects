package com.skillbid.profile.dto.request;

import com.skillbid.profile.entity.ProficiencyLevel;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Freelancer Skill Request Payload")
public record FreelancerSkillRequest(
        @Schema(description = "Skill Name", example = "Spring Boot")
        @NotBlank(message = "Skill name is required")
        String skillName,

        @Schema(description = "Proficiency level", example = "EXPERT")
        @NotNull(message = "Proficiency level is required")
        ProficiencyLevel proficiency,

        @Schema(description = "Years of experience", example = "4")
        @Min(value = 0, message = "Years of experience cannot be negative")
        Integer yearsExperience
) {}
