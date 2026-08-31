package com.skillbid.auth.controller;

import com.skillbid.auth.dto.request.LoginRequest;
import com.skillbid.auth.dto.request.RegisterRequest;
import com.skillbid.auth.dto.request.TokenRefreshRequest;
import com.skillbid.auth.dto.response.AuthResponse;
import com.skillbid.auth.dto.response.UserSummaryResponse;
import com.skillbid.auth.security.userdetails.UserPrincipal;
import com.skillbid.auth.service.AuthService;
import com.skillbid.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication & Security API", description = "Endpoints for user registration, authentication, token refresh rotation, and logout")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    @Operation(summary = "Register New User Account", description = "Registers a new user as ROLE_CLIENT or ROLE_FREELANCER using email and password.")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "201", description = "User registered successfully",
                    content = @Content(schema = @Schema(implementation = ApiResponse.class))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Validation failure or email already exists"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "500", description = "Internal server error")
    })
    public ResponseEntity<ApiResponse<UserSummaryResponse>> register(
            @Valid @RequestBody RegisterRequest request) {
        UserSummaryResponse response = authService.register(request);
        return new ResponseEntity<>(
                ApiResponse.success("User registered successfully.", response),
                HttpStatus.CREATED
        );
    }

    @PostMapping("/login")
    @Operation(summary = "Authenticate Credentials & Issue JWT", description = "Verifies email and password using BCrypt and returns signed JWT access token and refresh token.")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Authentication successful",
                    content = @Content(schema = @Schema(implementation = ApiResponse.class))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Invalid email or password credentials"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request payload")
    })
    public ResponseEntity<ApiResponse<AuthResponse>> login(
            @Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(
                ApiResponse.success("Authentication successful.", response)
        );
    }

    @PostMapping("/refresh")
    @Operation(summary = "Rotate Refresh Token & Issue Access JWT", description = "Validates an unexpired Refresh Token, revokes old refresh token in PostgreSQL, and issues a new signed Access JWT.")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Tokens refreshed successfully",
                    content = @Content(schema = @Schema(implementation = ApiResponse.class))),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Expired or revoked refresh token"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Missing refresh token payload")
    })
    public ResponseEntity<ApiResponse<AuthResponse>> refresh(
            @Valid @RequestBody TokenRefreshRequest request) {
        AuthResponse response = authService.refreshToken(request);
        return ResponseEntity.ok(
                ApiResponse.success("Tokens refreshed successfully.", response)
        );
    }

    @PostMapping("/logout")
    @Operation(summary = "User Logout & Refresh Token Revocation", description = "Revokes the active Refresh Token record in PostgreSQL database.")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Logged out successfully"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthenticated request")
    })
    public ResponseEntity<ApiResponse<Void>> logout(
            @RequestBody(required = false) TokenRefreshRequest refreshRequest,
            @Parameter(hidden = true) @AuthenticationPrincipal UserPrincipal userPrincipal) {
        UUID userId = (userPrincipal != null) ? userPrincipal.getId() : null;
        String refreshToken = (refreshRequest != null) ? refreshRequest.refreshToken() : null;

        authService.logout(userId, refreshToken);
        return ResponseEntity.ok(
                ApiResponse.success("Logged out successfully.", null)
        );
    }

    @GetMapping("/me")
    @Operation(summary = "Get Current Authenticated User Summary", description = "Retrieves account summary and role claims for the currently logged in user.")
    @ApiResponses(value = {
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Current user retrieved"),
            @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Unauthenticated request")
    })
    public ResponseEntity<ApiResponse<UserSummaryResponse>> getCurrentUser(
            @Parameter(hidden = true) @AuthenticationPrincipal UserPrincipal userPrincipal) {
        UUID userId = (userPrincipal != null) ? userPrincipal.getId() : null;
        UserSummaryResponse response = authService.getCurrentUser(userId);
        return ResponseEntity.ok(
                ApiResponse.success("Current user profile retrieved successfully.", response)
        );
    }
}
