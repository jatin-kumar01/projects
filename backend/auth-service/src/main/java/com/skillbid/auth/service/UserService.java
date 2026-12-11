package com.skillbid.auth.service;

import com.skillbid.auth.dto.ClientProfileDto;
import com.skillbid.auth.dto.FreelancerProfileDto;
import com.skillbid.auth.dto.StatusUpdateRequest;
import com.skillbid.auth.dto.UserResponse;
import com.skillbid.auth.entity.AccountStatus;

import java.util.List;

public interface UserService {

    FreelancerProfileDto getFreelancerProfile(Long userId);

    FreelancerProfileDto updateFreelancerProfile(String email, FreelancerProfileDto dto);

    ClientProfileDto getClientProfile(Long userId);

    ClientProfileDto updateClientProfile(String email, ClientProfileDto dto);

    UserResponse getCurrentUser(String email);

    // Admin Operations
    List<UserResponse> getAllUsers();

    List<UserResponse> getClientsByStatus(AccountStatus status);

    UserResponse updateUserStatus(Long userId, StatusUpdateRequest request);
}
