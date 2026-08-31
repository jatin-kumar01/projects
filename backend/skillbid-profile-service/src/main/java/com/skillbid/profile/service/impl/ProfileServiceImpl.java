package com.skillbid.profile.service.impl;

import com.skillbid.common.exception.ResourceNotFoundException;
import com.skillbid.profile.dto.request.ClientProfileRequest;
import com.skillbid.profile.dto.request.FreelancerProfileRequest;
import com.skillbid.profile.dto.request.FreelancerSkillRequest;
import com.skillbid.profile.dto.response.*;
import com.skillbid.profile.entity.*;
import com.skillbid.profile.repository.ClientProfileRepository;
import com.skillbid.profile.repository.FreelancerProfileRepository;
import com.skillbid.profile.repository.SkillRepository;
import com.skillbid.profile.service.ProfileService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProfileServiceImpl implements ProfileService {

    private final FreelancerProfileRepository freelancerRepository;
    private final ClientProfileRepository clientRepository;
    private final SkillRepository skillRepository;

    @Override
    @Transactional
    public FreelancerProfileResponse createOrUpdateFreelancerProfile(UUID userId, FreelancerProfileRequest request) {
        FreelancerProfileEntity profile = freelancerRepository.findByUserId(userId)
                .orElseGet(() -> FreelancerProfileEntity.builder().userId(userId).build());

        profile.setTitle(request.title());
        profile.setBio(request.bio());
        profile.setHourlyRate(request.hourlyRate() != null ? request.hourlyRate() : profile.getHourlyRate());
        profile.setExperienceYears(request.experienceYears() != null ? request.experienceYears() : profile.getExperienceYears());
        profile.setGithubUrl(request.githubUrl());
        profile.setLinkedinUrl(request.linkedinUrl());
        profile.setWebsiteUrl(request.websiteUrl());
        profile.setLocation(request.location());
        if (request.isAvailable() != null) {
            profile.setAvailable(request.isAvailable());
        }

        if (request.skills() != null) {
            profile.getSkills().clear();
            for (FreelancerSkillRequest skillReq : request.skills()) {
                SkillEntity skill = skillRepository.findByNameIgnoreCase(skillReq.skillName())
                        .orElseGet(() -> skillRepository.save(
                                SkillEntity.builder()
                                        .name(skillReq.skillName())
                                        .category("General")
                                        .build()
                        ));

                FreelancerSkillEntity profileSkill = FreelancerSkillEntity.builder()
                        .profile(profile)
                        .skill(skill)
                        .proficiency(skillReq.proficiency())
                        .yearsExperience(skillReq.yearsExperience() != null ? skillReq.yearsExperience() : 1)
                        .build();

                profile.getSkills().add(profileSkill);
            }
        }

        FreelancerProfileEntity saved = freelancerRepository.save(profile);
        log.info("Saved Freelancer Profile for user ID: {}", userId);
        return mapToFreelancerResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public FreelancerProfileResponse getFreelancerProfileByUserId(UUID userId) {
        FreelancerProfileEntity profile = freelancerRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("FreelancerProfile", "userId", userId));
        return mapToFreelancerResponse(profile);
    }

    @Override
    @Transactional
    public ClientProfileResponse createOrUpdateClientProfile(UUID userId, ClientProfileRequest request) {
        ClientProfileEntity profile = clientRepository.findByUserId(userId)
                .orElseGet(() -> ClientProfileEntity.builder().userId(userId).build());

        profile.setCompanyName(request.companyName());
        profile.setCompanyWebsite(request.companyWebsite());
        profile.setDescription(request.description());
        profile.setIndustry(request.industry());
        profile.setCompanySize(request.companySize());
        profile.setLocation(request.location());

        ClientProfileEntity saved = clientRepository.save(profile);
        log.info("Saved Client Profile for user ID: {}", userId);
        return mapToClientResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public ClientProfileResponse getClientProfileByUserId(UUID userId) {
        ClientProfileEntity profile = clientRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("ClientProfile", "userId", userId));
        return mapToClientResponse(profile);
    }

    @Override
    @Transactional(readOnly = true)
    public List<SkillResponse> getAllCatalogSkills() {
        return skillRepository.findAll().stream()
                .map(s -> new SkillResponse(s.getId(), s.getName(), s.getCategory()))
                .toList();
    }

    private FreelancerProfileResponse mapToFreelancerResponse(FreelancerProfileEntity entity) {
        List<FreelancerSkillResponse> skillResponses = entity.getSkills().stream()
                .map(s -> new FreelancerSkillResponse(
                        s.getSkill().getId(),
                        s.getSkill().getName(),
                        s.getSkill().getCategory(),
                        s.getProficiency(),
                        s.getYearsExperience()
                )).toList();

        return new FreelancerProfileResponse(
                entity.getId(),
                entity.getUserId(),
                entity.getTitle(),
                entity.getBio(),
                entity.getHourlyRate(),
                entity.getExperienceYears(),
                entity.getGithubUrl(),
                entity.getLinkedinUrl(),
                entity.getWebsiteUrl(),
                entity.getLocation(),
                entity.isAvailable(),
                skillResponses,
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }

    private ClientProfileResponse mapToClientResponse(ClientProfileEntity entity) {
        return new ClientProfileResponse(
                entity.getId(),
                entity.getUserId(),
                entity.getCompanyName(),
                entity.getCompanyWebsite(),
                entity.getDescription(),
                entity.getIndustry(),
                entity.getCompanySize(),
                entity.getLocation(),
                entity.getCreatedAt(),
                entity.getUpdatedAt()
        );
    }
}
