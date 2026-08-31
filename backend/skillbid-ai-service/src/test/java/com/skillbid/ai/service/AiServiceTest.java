package com.skillbid.ai.service;

import com.skillbid.ai.dto.request.ProposalGenerateRequest;
import com.skillbid.ai.dto.request.SkillGapRequest;
import com.skillbid.ai.dto.response.ProposalGenerateResponse;
import com.skillbid.ai.dto.response.SkillGapResponse;
import com.skillbid.ai.entity.AiGenerationEntity;
import com.skillbid.ai.repository.AiGenerationRepository;
import com.skillbid.ai.service.impl.AiServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

class AiServiceTest {

    @Mock
    private AiGenerationRepository aiGenerationRepository;

    @InjectMocks
    private AiServiceImpl aiService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void shouldGenerateProposal() {
        UUID userId = UUID.randomUUID();
        ProposalGenerateRequest request = new ProposalGenerateRequest("Cloud Migration", "Migrate to AWS", List.of("AWS", "Docker"));

        when(aiGenerationRepository.save(any(AiGenerationEntity.class))).thenAnswer(i -> i.getArgument(0));

        ProposalGenerateResponse response = aiService.generateProposal(userId, request);

        assertNotNull(response);
        assertTrue(response.generatedPitch().contains("Cloud Migration"));
    }

    @Test
    void shouldAnalyzeSkillGap() {
        UUID userId = UUID.randomUUID();
        SkillGapRequest request = new SkillGapRequest(List.of("Java", "Spring Boot", "Docker"), List.of("Java", "Spring Boot"));

        when(aiGenerationRepository.save(any(AiGenerationEntity.class))).thenAnswer(i -> i.getArgument(0));

        SkillGapResponse response = aiService.analyzeSkillGap(userId, request);

        assertNotNull(response);
        assertEquals(67, response.matchPercentage());
        assertEquals(1, response.missingSkills().size());
        assertEquals("Docker", response.missingSkills().get(0));
    }
}
