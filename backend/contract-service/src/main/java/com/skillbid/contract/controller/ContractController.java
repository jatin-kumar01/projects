package com.skillbid.contract.controller;

import com.skillbid.contract.dto.ContractCreateRequest;
import com.skillbid.contract.dto.ContractResponse;
import com.skillbid.contract.dto.WorkSubmissionRequest;
import com.skillbid.contract.security.UserPrincipal;
import com.skillbid.contract.service.ContractService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractController {

    private final ContractService contractService;

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_CLIENT')")
    public ResponseEntity<ContractResponse> createContract(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody ContractCreateRequest request) {
        return new ResponseEntity<>(contractService.createContract(principal.getId(), request), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ContractResponse> getContractById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal,
            Authentication authentication) {
        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        return ResponseEntity.ok(contractService.getContractById(id, principal.getId(), isAdmin));
    }

    @GetMapping("/my-contracts")
    public ResponseEntity<List<ContractResponse>> getMyContracts(
            @AuthenticationPrincipal UserPrincipal principal,
            Authentication authentication) {
        List<String> roles = authentication.getAuthorities().stream()
                .map(authority -> authority.getAuthority())
                .toList();

        String role = roles.contains("ROLE_ADMIN") ? "ROLE_ADMIN"
                : roles.contains("ROLE_CLIENT") ? "ROLE_CLIENT"
                : roles.contains("ROLE_FREELANCER") ? "ROLE_FREELANCER"
                : null;

        if (role == null) {
            throw new IllegalStateException("No supported role found for authenticated user.");
        }

        return ResponseEntity.ok(contractService.getMyContracts(principal.getId(), role));
    }

    @PatchMapping("/{id}/submit")
    @PreAuthorize("hasAuthority('ROLE_FREELANCER')")
    public ResponseEntity<ContractResponse> submitWork(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkSubmissionRequest request) {
        return ResponseEntity.ok(contractService.submitWork(id, principal.getId(), request));
    }

    @PatchMapping("/{id}/cancel")
    public ResponseEntity<ContractResponse> cancelContract(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(contractService.cancelContract(id, principal.getId()));
    }

    @PatchMapping("/{id}/approve")
    @PreAuthorize("hasAuthority('ROLE_CLIENT')")
    public ResponseEntity<ContractResponse> approveWork(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(contractService.approveWork(id, principal.getId()));
    }
}
