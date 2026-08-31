package com.skillbid.profile.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillbid.profile.dto.request.ClientProfileRequest;
import com.skillbid.profile.dto.request.FreelancerProfileRequest;
import com.skillbid.profile.dto.response.ClientProfileResponse;
import com.skillbid.profile.dto.response.FreelancerProfileResponse;
import com.skillbid.profile.dto.response.SkillResponse;
import com.skillbid.profile.service.ProfileService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Collections;
import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = ProfileController.class)
@AutoConfigureMockMvc(addFilters = false)
class ProfileControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private ProfileService profileService;

    @Test
    void shouldUpdateFreelancerProfile() throws Exception {
        UUID userId = UUID.randomUUID();
        FreelancerProfileRequest request = new FreelancerProfileRequest(
                "Java Architect", "Bio details", new BigDecimal("75.00"), 6,
                "https://github.com", "https://linkedin.com", "https://web.io", "Bengaluru", true, Collections.emptyList()
        );

        FreelancerProfileResponse response = new FreelancerProfileResponse(
                UUID.randomUUID(), userId, "Java Architect", "Bio details", new BigDecimal("75.00"), 6,
                "https://github.com", "https://linkedin.com", "https://web.io", "Bengaluru", true, Collections.emptyList(), Instant.now(), Instant.now()
        );

        when(profileService.createOrUpdateFreelancerProfile(eq(userId), any(FreelancerProfileRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/profiles/freelancer")
                        .header("X-User-Id", userId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.title").value("Java Architect"));
    }

    @Test
    void shouldGetFreelancerProfileByUserId() throws Exception {
        UUID userId = UUID.randomUUID();
        FreelancerProfileResponse response = new FreelancerProfileResponse(
                UUID.randomUUID(), userId, "React Lead", "Bio", new BigDecimal("50.00"), 4,
                null, null, null, "Mumbai", true, Collections.emptyList(), Instant.now(), Instant.now()
        );

        when(profileService.getFreelancerProfileByUserId(userId)).thenReturn(response);

        mockMvc.perform(get("/api/v1/profiles/freelancer/" + userId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.title").value("React Lead"));
    }

    @Test
    void shouldGetCatalogSkills() throws Exception {
        SkillResponse skill = new SkillResponse(UUID.randomUUID(), "Spring Boot", "Backend");
        when(profileService.getAllCatalogSkills()).thenReturn(List.of(skill));

        mockMvc.perform(get("/api/v1/profiles/skills"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data[0].name").value("Spring Boot"));
    }
}
