package com.skillbid.profile.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Client Profile Create/Update Request Payload")
public record ClientProfileRequest(
        @Schema(description = "Company Name", example = "TechCorp Solutions")
        @NotBlank(message = "Company name is required")
        @Size(max = 150, message = "Company name cannot exceed 150 characters")
        String companyName,

        @Schema(description = "Company Website URL", example = "https://techcorp.com")
        String companyWebsite,

        @Schema(description = "Company Overview Description", example = "Leading provider of cloud technology solutions.")
        @Size(max = 2000, message = "Description cannot exceed 2000 characters")
        String description,

        @Schema(description = "Industry Domain", example = "Software & IT Services")
        String industry,

        @Schema(description = "Company Size Range", example = "50-200 employees")
        String companySize,

        @Schema(description = "Company Location / HQ", example = "San Francisco, USA")
        @Size(max = 100, message = "Location cannot exceed 100 characters")
        String location
) {}
