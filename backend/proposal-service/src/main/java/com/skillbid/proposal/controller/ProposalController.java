package com.skillbid.proposal.controller;

import com.skillbid.proposal.dto.ProposalRequest;
import com.skillbid.proposal.dto.ProposalResponse;
import com.skillbid.proposal.entity.ProposalStatus;
import com.skillbid.proposal.security.UserPrincipal;
import com.skillbid.proposal.service.ProposalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/proposals")
@RequiredArgsConstructor
public class ProposalController {

    private final ProposalService proposalService;

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_FREELANCER')")
    public ResponseEntity<ProposalResponse> submitProposal(
            @Valid @RequestBody ProposalRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        ProposalResponse response = proposalService.submitProposal(request, principal.getId(), principal.getEmail());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_FREELANCER')")
    public ResponseEntity<ProposalResponse> updateProposal(
            @PathVariable Long id,
            @Valid @RequestBody ProposalRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        ProposalResponse response = proposalService.updateProposal(id, request, principal.getId());
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_FREELANCER')")
    public ResponseEntity<Void> withdrawProposal(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        proposalService.withdrawProposal(id, principal.getId());
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/withdraw")
    @PreAuthorize("hasAuthority('ROLE_FREELANCER')")
    public ResponseEntity<Void> withdrawProposalPatch(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal) {
        proposalService.withdrawProposal(id, principal.getId());
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyAuthority('ROLE_CLIENT', 'ROLE_ADMIN')")
    public ResponseEntity<ProposalResponse> updateProposalStatus(
            @PathVariable Long id,
            @RequestParam ProposalStatus status,
            @AuthenticationPrincipal UserPrincipal principal) {
        ProposalResponse response = proposalService.updateProposalStatus(id, status, principal.getId());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProposalResponse> getProposalById(@PathVariable Long id) {
        ProposalResponse response = proposalService.getProposalById(id);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<ProposalResponse>> getProposalsByProject(@PathVariable Long projectId) {
        List<ProposalResponse> responses = proposalService.getProposalsByProject(projectId);
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/my-proposals")
    @PreAuthorize("hasAuthority('ROLE_FREELANCER')")
    public ResponseEntity<List<ProposalResponse>> getMyProposals(
            @AuthenticationPrincipal UserPrincipal principal) {
        List<ProposalResponse> responses = proposalService.getMyProposals(principal.getId());
        return ResponseEntity.ok(responses);
    }
}
