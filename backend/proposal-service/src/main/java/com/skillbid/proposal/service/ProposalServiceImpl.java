package com.skillbid.proposal.service;

import com.skillbid.proposal.dto.ProposalRequest;
import com.skillbid.proposal.dto.ProposalResponse;
import com.skillbid.proposal.entity.Proposal;
import com.skillbid.proposal.entity.ProposalStatus;
import com.skillbid.proposal.repository.ProposalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProposalServiceImpl implements ProposalService {

    private final ProposalRepository proposalRepository;

    @Override
    @Transactional
    public ProposalResponse submitProposal(ProposalRequest request, Long freelancerId, String freelancerEmail) {
        if (proposalRepository.existsByProjectIdAndFreelancerId(request.getProjectId(), freelancerId)) {
            throw new RuntimeException("You have already submitted a proposal for this project");
        }

        Proposal proposal = Proposal.builder()
                .projectId(request.getProjectId())
                .freelancerId(freelancerId)
                .freelancerEmail(freelancerEmail)
                .bidAmount(request.getBidAmount())
                .deliveryDays(request.getDeliveryDays())
                .coverLetter(request.getCoverLetter())
                .status(ProposalStatus.PENDING)
                .build();

        Proposal saved = proposalRepository.save(proposal);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public ProposalResponse updateProposal(Long proposalId, ProposalRequest request, Long freelancerId) {
        Proposal proposal = proposalRepository.findById(proposalId)
                .orElseThrow(() -> new RuntimeException("Proposal not found with id: " + proposalId));

        if (!proposal.getFreelancerId().equals(freelancerId)) {
            throw new RuntimeException("Access denied: You can only update your own proposals");
        }

        if (proposal.getStatus() != ProposalStatus.PENDING) {
            throw new RuntimeException("Cannot edit proposal that is no longer pending");
        }

        proposal.setBidAmount(request.getBidAmount());
        proposal.setDeliveryDays(request.getDeliveryDays());
        proposal.setCoverLetter(request.getCoverLetter());

        Proposal updated = proposalRepository.save(proposal);
        return mapToResponse(updated);
    }

    @Override
    @Transactional
    public void withdrawProposal(Long proposalId, Long freelancerId) {
        Proposal proposal = proposalRepository.findById(proposalId)
                .orElseThrow(() -> new RuntimeException("Proposal not found with id: " + proposalId));

        if (!proposal.getFreelancerId().equals(freelancerId)) {
            throw new RuntimeException("Access denied: You can only withdraw your own proposals");
        }

        if (proposal.getStatus() != ProposalStatus.PENDING) {
            throw new RuntimeException("Cannot withdraw proposal that is no longer pending");
        }

        proposal.setStatus(ProposalStatus.WITHDRAWN);
        proposalRepository.save(proposal);
    }

    @Override
    @Transactional
    public ProposalResponse updateProposalStatus(Long proposalId, ProposalStatus status, Long userId) {
        Proposal proposal = proposalRepository.findById(proposalId)
                .orElseThrow(() -> new RuntimeException("Proposal not found with id: " + proposalId));

        proposal.setStatus(status);
        Proposal updated = proposalRepository.save(proposal);
        return mapToResponse(updated);
    }

    @Override
    public ProposalResponse getProposalById(Long proposalId) {
        Proposal proposal = proposalRepository.findById(proposalId)
                .orElseThrow(() -> new RuntimeException("Proposal not found with id: " + proposalId));
        return mapToResponse(proposal);
    }

    @Override
    public List<ProposalResponse> getProposalsByProject(Long projectId) {
        return proposalRepository.findByProjectId(projectId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ProposalResponse> getMyProposals(Long freelancerId) {
        return proposalRepository.findByFreelancerId(freelancerId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private ProposalResponse mapToResponse(Proposal proposal) {
        return ProposalResponse.builder()
                .id(proposal.getId())
                .projectId(proposal.getProjectId())
                .freelancerId(proposal.getFreelancerId())
                .freelancerEmail(proposal.getFreelancerEmail())
                .bidAmount(proposal.getBidAmount())
                .deliveryDays(proposal.getDeliveryDays())
                .coverLetter(proposal.getCoverLetter())
                .status(proposal.getStatus())
                .createdAt(proposal.getCreatedAt())
                .updatedAt(proposal.getUpdatedAt())
                .build();
    }
}
