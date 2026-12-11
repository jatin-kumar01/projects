package com.skillbid.contract.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ContractCreateRequest {

    @NotNull(message = "Project ID is required")
    private Long projectId;

    @NotNull(message = "Proposal ID is required")
    private Long proposalId;

    @NotNull(message = "Freelancer ID is required")
    private Long freelancerId;

    @NotNull(message = "Agreed amount is required")
    @Positive(message = "Agreed amount must be greater than zero")
    private Double agreedAmount;
}
