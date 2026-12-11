package com.skillbid.contract.dto;

import com.skillbid.contract.entity.ContractStatus;
import com.skillbid.contract.entity.EscrowStatus;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContractResponse {

    private Long id;
    private Long projectId;
    private Long proposalId;
    private Long clientId;
    private Long freelancerId;
    private Double agreedAmount;
    private String submissionNotes;
    private ContractStatus status;
    private EscrowStatus escrowStatus;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
