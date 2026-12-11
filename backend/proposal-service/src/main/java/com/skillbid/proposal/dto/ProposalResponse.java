package com.skillbid.proposal.dto;

import com.skillbid.proposal.entity.ProposalStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProposalResponse {

    private Long id;
    private Long projectId;
    private Long freelancerId;
    private String freelancerEmail;
    private BigDecimal bidAmount;
    private Integer deliveryDays;
    private String coverLetter;
    private ProposalStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
