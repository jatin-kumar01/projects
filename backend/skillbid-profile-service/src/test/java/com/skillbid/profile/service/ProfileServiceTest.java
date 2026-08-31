package com.skillbid.profile.service;

import com.skillbid.profile.dto.request.FreelancerProfileRequest;
import com.skillbid.profile.dto.response.FreelancerProfileResponse;
import com.skillbid.profile.entity.FreelancerProfileEntity;
import com.skillbid.profile.repository.ClientProfileRepository;
import com.skillbid.profile.repository.FreelancerProfileRepository;
import com.skillbid.profile.repository.SkillRepository;
import com.skillbid.profile.service.impl.ProfileServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

class ProfileServiceTest {

    @Mock
    private FreelancerProfileRepository freelancerRepository;

    @Mock
    private ClientProfileRepository clientRepository;

    @Mock
    private SkillRepository skillRepository;

    @InjectMocks
    private ProfileServiceImpl profileService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void shouldCreateOrUpdateFreelancerProfile() {
        UUID userId = UUID.randomUUID();
        FreelancerProfileRequest request = new FreelancerProfileRequest(
                "Full Stack Developer", "Bio", new BigDecimal("60.00"), 5,
                null, null, null, "Delhi", true, Collections.emptyList()
        );

        FreelancerProfileEntity savedEntity = FreelancerProfileEntity.builder()
                .id(UUID.randomUUID())
                .userId(userId)
                .title("Full Stack Developer")
                .bio("Bio")
                .hourlyRate(new BigDecimal("60.00"))
                .experienceYears(5)
                .location("Delhi")
                .available(true)
                .skills(Collections.emptyList())
                .build();

        when(freelancerRepository.findByUserId(userId)).thenReturn(Optional.empty());
        when(freelancerRepository.save(any(FreelancerProfileEntity.class))).thenReturn(savedEntity);

        FreelancerProfileResponse response = profileService.createOrUpdateFreelancerProfile(userId, request);

        assertNotNull(response);
        assertEquals("Full Stack Developer", response.title());
        assertEquals("Delhi", response.location());
    }

    @Test
    void shouldGetFreelancerProfileByUserId() {
        UUID userId = UUID.randomUUID();
        FreelancerProfileEntity entity = FreelancerProfileEntity.builder()
                .id(UUID.randomUUID())
                .userId(userId)
                .title("Backend Engineer")
                .skills(Collections.emptyList())
                .build();

        when(freelancerRepository.findByUserId(userId)).thenReturn(Optional.of(entity));

        FreelancerProfileResponse response = profileService.getFreelancerProfileByUserId(userId);

        assertNotNull(response);
        assertEquals("Backend Engineer", response.title());
    }
}
