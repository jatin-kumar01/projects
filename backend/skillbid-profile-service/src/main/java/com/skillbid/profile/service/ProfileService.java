package com.skillbid.profile.service;

import com.skillbid.profile.dto.request.ClientProfileRequest;
import com.skillbid.profile.dto.request.FreelancerProfileRequest;
import com.skillbid.profile.dto.response.ClientProfileResponse;
import com.skillbid.profile.dto.response.FreelancerProfileResponse;
import com.skillbid.profile.dto.response.SkillResponse;

import java.util.List;
import java.util.UUID;

public interface ProfileService {
    FreelancerProfileResponse createOrUpdateFreelancerProfile(UUID userId, FreelancerProfileRequest request);
    FreelancerProfileResponse getFreelancerProfileByUserId(UUID userId);
    
    ClientProfileResponse createOrUpdateClientProfile(UUID userId, ClientProfileRequest request);
    ClientProfileResponse getClientProfileByUserId(UUID userId);
    
    List<SkillResponse> getAllCatalogSkills();
}
