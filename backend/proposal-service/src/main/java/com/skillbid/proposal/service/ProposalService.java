package com.skillbid.proposal.service;

import com.skillbid.proposal.dto.ProposalRequest;
import com.skillbid.proposal.dto.ProposalResponse;
import com.skillbid.proposal.entity.ProposalStatus;

import java.util.List;

public interface ProposalService {
    ProposalResponse submitProposal(ProposalRequest request, Long freelancerId, String freelancerEmail);
    ProposalResponse updateProposal(Long proposalId, ProposalRequest request, Long freelancerId);
    void withdrawProposal(Long proposalId, Long freelancerId);
    ProposalResponse updateProposalStatus(Long proposalId, ProposalStatus status, Long userId);
    ProposalResponse getProposalById(Long proposalId);
    List<ProposalResponse> getProposalsByProject(Long projectId);
    List<ProposalResponse> getMyProposals(Long freelancerId);
}
