package com.skillbid.profile.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;
import java.util.UUID;

@Schema(description = "Client Company Profile Response Payload")
public record ClientProfileResponse(
        @Schema(description = "Profile ID", example = "c1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID id,

        @Schema(description = "User ID", example = "a1b2c3d4-e5f6-7890-abcd-1234567890ab")
        UUID userId,

        @Schema(description = "Company Name", example = "TechCorp Solutions")
        String companyName,

        @Schema(description = "Company Website URL", example = "https://techcorp.com")
        String companyWebsite,

        @Schema(description = "Company Description")
        String description,

        @Schema(description = "Industry Domain", example = "Software Services")
        String industry,

        @Schema(description = "Company Size", example = "50-200 employees")
        String companySize,

        @Schema(description = "HQ Location", example = "San Francisco, USA")
        String location,

        @Schema(description = "Creation Timestamp")
        Instant createdAt,

        @Schema(description = "Last Update Timestamp")
        Instant updatedAt
) {}
