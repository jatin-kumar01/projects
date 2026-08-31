package com.skillbid.profile.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.util.List;

@Schema(description = "Freelancer Profile Create/Update Request Payload")
public record FreelancerProfileRequest(
        @Schema(description = "Professional Headline", example = "Senior Full-Stack Java & React Developer")
        @NotBlank(message = "Title is required")
        @Size(max = 150, message = "Title cannot exceed 150 characters")
        String title,

        @Schema(description = "Professional Biography", example = "Over 5 years experience designing microservices...")
        @Size(max = 2000, message = "Bio cannot exceed 2000 characters")
        String bio,

        @Schema(description = "Hourly Rate in USD", example = "65.00")
        @DecimalMin(value = "0.0", message = "Hourly rate cannot be negative")
        BigDecimal hourlyRate,

        @Schema(description = "Total Years of Professional Experience", example = "5")
        @Min(value = 0, message = "Experience years cannot be negative")
        Integer experienceYears,

        @Schema(description = "GitHub Profile URL", example = "https://github.com/developer")
        String githubUrl,

        @Schema(description = "LinkedIn Profile URL", example = "https://linkedin.com/in/developer")
        String linkedinUrl,

        @Schema(description = "Personal Website URL", example = "https://developer.io")
        String websiteUrl,

        @Schema(description = "Location / City, Country", example = "Bengaluru, India")
        @Size(max = 100, message = "Location cannot exceed 100 characters")
        String location,

        @Schema(description = "Availability for new projects", example = "true")
        Boolean isAvailable,

        @Schema(description = "List of skills and proficiency levels")
        List<FreelancerSkillRequest> skills
) {}
