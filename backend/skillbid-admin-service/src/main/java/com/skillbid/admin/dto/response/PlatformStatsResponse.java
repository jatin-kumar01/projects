package com.skillbid.admin.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.math.BigDecimal;

@Schema(description = "Platform-wide Executive Metrics Response Payload")
public record PlatformStatsResponse(
        @Schema(description = "Total Registered Users Count", example = "1250")
        Long totalUsers,

        @Schema(description = "Total Active Freelancers Count", example = "850")
        Long totalFreelancers,

        @Schema(description = "Total Active Clients Count", example = "400")
        Long totalClients,

        @Schema(description = "Total Projects Posted Count", example = "320")
        Long totalProjects,

        @Schema(description = "Total Bids Submitted Count", example = "1450")
        Long totalBids,

        @Schema(description = "Total Platform Volume USD", example = "450000.00")
        BigDecimal totalPlatformVolumeUsd
) {}
