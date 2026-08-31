package com.skillbid.ai.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "AI Proposal Generation Response Payload")
public record ProposalGenerateResponse(
        @Schema(description = "Generated Tailored Pitch Cover Letter")
        String generatedPitch,

        @Schema(description = "Key Selling Highlights Summary")
        String keyHighlights
) {}
