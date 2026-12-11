package com.skillbid.contract.service;

import com.skillbid.contract.dto.ContractCreateRequest;
import com.skillbid.contract.dto.ContractResponse;
import com.skillbid.contract.dto.WorkSubmissionRequest;
import com.skillbid.contract.entity.Contract;
import com.skillbid.contract.entity.ContractStatus;
import com.skillbid.contract.entity.EscrowStatus;
import com.skillbid.contract.exception.GlobalExceptionHandler.*;
import com.skillbid.contract.repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ContractServiceImpl implements ContractService {

    private final ContractRepository contractRepository;

    @Override
    @Transactional
    public ContractResponse createContract(Long clientId, ContractCreateRequest request) {
        if (contractRepository.findByProjectId(request.getProjectId()).isPresent()) {
            throw new BadRequestException("A contract already exists for this project.");
        }

        Contract contract = Contract.builder()
                .projectId(request.getProjectId())
                .proposalId(request.getProposalId())
                .clientId(clientId)
                .freelancerId(request.getFreelancerId())
                .agreedAmount(request.getAgreedAmount())
                .status(ContractStatus.ACTIVE)
                .escrowStatus(EscrowStatus.NOT_STARTED)
                .build();

        return mapToResponse(contractRepository.save(contract));
    }

    @Override
    @Transactional(readOnly = true)
    public ContractResponse getContractById(Long contractId, Long userId, boolean isAdmin) {
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("Contract not found with id: " + contractId));

        if (!isAdmin && !contract.getClientId().equals(userId) && !contract.getFreelancerId().equals(userId)) {
            throw new ForbiddenException("You are not authorized to view this contract.");
        }

        return mapToResponse(contract);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ContractResponse> getMyContracts(Long userId, String role) {
        List<Contract> contracts;
        if ("ROLE_ADMIN".equals(role)) {
            contracts = contractRepository.findAll();
        } else if ("ROLE_CLIENT".equals(role)) {
            contracts = contractRepository.findByClientId(userId);
        } else if ("ROLE_FREELANCER".equals(role)) {
            contracts = contractRepository.findByFreelancerId(userId);
        } else {
            throw new BadRequestException("Unsupported user role for contract listing.");
        }

        return contracts.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ContractResponse submitWork(Long contractId, Long freelancerId, WorkSubmissionRequest request) {
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("Contract not found with id: " + contractId));

        if (!contract.getFreelancerId().equals(freelancerId)) {
            throw new ForbiddenException("Only the assigned freelancer can submit work.");
        }

        if (contract.getStatus() != ContractStatus.ACTIVE) {
            throw new BadRequestException("Work can only be submitted for ACTIVE contracts.");
        }

        contract.setSubmissionNotes(request.getSubmissionNotes());
        contract.setStatus(ContractStatus.SUBMITTED);
        return mapToResponse(contractRepository.save(contract));
    }

    @Override
    @Transactional
    public ContractResponse approveWork(Long contractId, Long clientId) {
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("Contract not found with id: " + contractId));

        if (!contract.getClientId().equals(clientId)) {
            throw new ForbiddenException("Only the hiring client can approve contract delivery.");
        }

        if (contract.getStatus() != ContractStatus.SUBMITTED) {
            throw new BadRequestException("Contract must be in SUBMITTED state before approval.");
        }

        contract.setStatus(ContractStatus.COMPLETED);
        // No payment or escrow integration is enabled in this application.
        return mapToResponse(contractRepository.save(contract));
    }

    @Override
    @Transactional
    public ContractResponse cancelContract(Long contractId, Long userId) {
        Contract contract = contractRepository.findById(contractId)
                .orElseThrow(() -> new ResourceNotFoundException("Contract not found with id: " + contractId));

        if (!contract.getClientId().equals(userId) && !contract.getFreelancerId().equals(userId)) {
            throw new ForbiddenException("Only the client or assigned freelancer can cancel this contract.");
        }

        if (contract.getStatus() != ContractStatus.ACTIVE
                && contract.getStatus() != ContractStatus.SUBMITTED) {
            throw new BadRequestException("Only ACTIVE or SUBMITTED contracts can be cancelled.");
        }

        contract.setStatus(ContractStatus.CANCELLED);
        return mapToResponse(contractRepository.save(contract));
    }

    private ContractResponse mapToResponse(Contract contract) {
        return ContractResponse.builder()
                .id(contract.getId())
                .projectId(contract.getProjectId())
                .proposalId(contract.getProposalId())
                .clientId(contract.getClientId())
                .freelancerId(contract.getFreelancerId())
                .agreedAmount(contract.getAgreedAmount())
                .submissionNotes(contract.getSubmissionNotes())
                .status(contract.getStatus())
                .escrowStatus(contract.getEscrowStatus())
                .createdAt(contract.getCreatedAt())
                .updatedAt(contract.getUpdatedAt())
                .build();
    }
}
