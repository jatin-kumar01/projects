package com.skillbid.profile.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Schema(description = "Freelancer Profile Summary Response")
public record FreelancerProfileResponse(
        @Schema(description = "Profile ID", example = "f1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID id,

        @Schema(description = "User ID", example = "a1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID userId,

        @Schema(description = "Professional Headline", example = "Senior Full-Stack Developer")
        String title,

        @Schema(description = "Professional Biography")
        String bio,

        @Schema(description = "Hourly Rate in USD", example = "65.00")
        BigDecimal hourlyRate,

        @Schema(description = "Total Experience Years", example = "5")
        Integer experienceYears,

        @Schema(description = "GitHub URL", example = "https://github.com/dev")
        String githubUrl,

        @Schema(description = "LinkedIn URL", example = "https://linkedin.com/in/dev")
        String linkedinUrl,

        @Schema(description = "Personal Website URL", example = "https://dev.io")
        String websiteUrl,

        @Schema(description = "Location", example = "Bengaluru, India")
        String location,

        @Schema(description = "Project Availability Status", example = "true")
        boolean isAvailable,

        @Schema(description = "List of assigned skills")
        List<FreelancerSkillResponse> skills,

        @Schema(description = "Profile Creation Timestamp")
        Instant createdAt,

        @Schema(description = "Profile Last Update Timestamp")
        Instant updatedAt
) {}
