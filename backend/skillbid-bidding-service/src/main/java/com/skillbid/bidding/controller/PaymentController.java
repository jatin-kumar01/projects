package com.skillbid.bidding.controller;

import com.skillbid.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
@Tag(name = "Payments & Wallet API", description = "Endpoints for wallet balance, transaction ledger, invoices, and escrow management")
public class PaymentController {

    @GetMapping("/wallet")
    @Operation(summary = "Get User Wallet Balance", description = "Retrieves current wallet balance, currency, and recent ledger entries.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getWallet(
            @RequestHeader(value = "X-User-Id", required = false) String userIdHeader,
            @RequestParam(value = "userId", required = false) String userIdParam) {
        String userId = (userIdHeader != null && !userIdHeader.isBlank()) ? userIdHeader : userIdParam;

        Map<String, Object> walletData = new HashMap<>();
        walletData.put("userId", userId != null ? userId : "user-default");
        walletData.put("balance", new BigDecimal("12500.00"));
        walletData.put("pendingEscrow", new BigDecimal("2400.00"));
        walletData.put("currency", "USD");

        List<Map<String, Object>> txList = new ArrayList<>();
        Map<String, Object> tx1 = new HashMap<>();
        tx1.put("id", UUID.randomUUID().toString());
        tx1.put("type", "ESCROW_RELEASE");
        tx1.put("amount", new BigDecimal("1500.00"));
        tx1.put("status", "COMPLETED");
        tx1.put("description", "Payment for AI Milestone 1");
        tx1.put("createdAt", Instant.now().toString());
        txList.add(tx1);

        walletData.put("transactions", txList);
        return ResponseEntity.ok(ApiResponse.success("Wallet balance retrieved successfully.", walletData));
    }

    @GetMapping("/history")
    @Operation(summary = "Get Payment Transaction History", description = "Retrieves payment history records for the user.")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getPaymentHistory(
            @RequestHeader(value = "X-User-Id", required = false) String userIdHeader,
            @RequestParam(value = "userId", required = false) String userIdParam) {
        List<Map<String, Object>> txList = new ArrayList<>();
        Map<String, Object> tx1 = new HashMap<>();
        tx1.put("id", UUID.randomUUID().toString());
        tx1.put("type", "DEPOSIT");
        tx1.put("amount", new BigDecimal("5000.00"));
        tx1.put("status", "COMPLETED");
        tx1.put("date", Instant.now().toString());
        txList.add(tx1);

        return ResponseEntity.ok(ApiResponse.success("Payment history retrieved successfully.", txList));
    }

    @PostMapping
    @Operation(summary = "Create Payment", description = "Creates a new payment or deposit entry.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> createPayment(@RequestBody Map<String, Object> paymentData) {
        Map<String, Object> res = new HashMap<>(paymentData);
        res.put("id", UUID.randomUUID().toString());
        res.put("status", "COMPLETED");
        res.put("createdAt", Instant.now().toString());
        return ResponseEntity.ok(ApiResponse.success("Payment created successfully.", res));
    }

    @PostMapping("/{paymentId}/confirm")
    @Operation(summary = "Confirm Payment", description = "Confirms a pending payment transaction.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> confirmPayment(@PathVariable("paymentId") String paymentId) {
        Map<String, Object> res = new HashMap<>();
        res.put("paymentId", paymentId);
        res.put("status", "CONFIRMED");
        return ResponseEntity.ok(ApiResponse.success("Payment confirmed successfully.", res));
    }

    @PostMapping("/invoice")
    @Operation(summary = "Create Invoice", description = "Generates a project invoice.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> createInvoice(@RequestBody Map<String, Object> invoiceData) {
        Map<String, Object> res = new HashMap<>(invoiceData);
        res.put("id", UUID.randomUUID().toString());
        res.put("status", "ISSUED");
        res.put("createdAt", Instant.now().toString());
        return ResponseEntity.ok(ApiResponse.success("Invoice created successfully.", res));
    }

    @GetMapping("/invoices")
    @Operation(summary = "Get Invoices", description = "Retrieves all invoices for the user.")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getInvoices(
            @RequestHeader(value = "X-User-Id", required = false) String userIdHeader,
            @RequestParam(value = "userId", required = false) String userIdParam) {
        return ResponseEntity.ok(ApiResponse.success("Invoices retrieved successfully.", new ArrayList<>()));
    }

    @GetMapping("/escrow/{projectId}")
    @Operation(summary = "Get Escrow Details", description = "Retrieves escrow status for a project.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getEscrow(@PathVariable("projectId") String projectId) {
        Map<String, Object> escrow = new HashMap<>();
        escrow.put("projectId", projectId);
        escrow.put("escrowId", "escrow-" + projectId);
        escrow.put("amount", new BigDecimal("2500.00"));
        escrow.put("status", "FUNDED");
        return ResponseEntity.ok(ApiResponse.success("Escrow details retrieved successfully.", escrow));
    }

    @PostMapping("/escrow/{escrowId}/release")
    @Operation(summary = "Release Escrow", description = "Releases milestone escrow payment to freelancer.")
    public ResponseEntity<ApiResponse<Map<String, Object>>> releaseEscrow(@PathVariable("escrowId") String escrowId) {
        Map<String, Object> res = new HashMap<>();
        res.put("escrowId", escrowId);
        res.put("status", "RELEASED");
        return ResponseEntity.ok(ApiResponse.success("Escrow payment released successfully.", res));
    }
}
