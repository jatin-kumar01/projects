package com.skillbid.contract.service;

import com.skillbid.contract.dto.ContractCreateRequest;
import com.skillbid.contract.dto.ContractResponse;
import com.skillbid.contract.dto.WorkSubmissionRequest;

import java.util.List;

public interface ContractService {
    ContractResponse createContract(Long clientId, ContractCreateRequest request);
    ContractResponse getContractById(Long contractId, Long userId, boolean isAdmin);
    List<ContractResponse> getMyContracts(Long userId, String role);
    ContractResponse submitWork(Long contractId, Long freelancerId, WorkSubmissionRequest request);
    ContractResponse approveWork(Long contractId, Long clientId);
    ContractResponse cancelContract(Long contractId, Long userId);
}
