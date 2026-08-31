package com.skillbid.ai.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.skillbid.ai.dto.request.ProposalGenerateRequest;
import com.skillbid.ai.dto.request.SkillGapRequest;
import com.skillbid.ai.dto.response.ProposalGenerateResponse;
import com.skillbid.ai.dto.response.SkillGapResponse;
import com.skillbid.ai.service.AiService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = AiController.class)
@AutoConfigureMockMvc(addFilters = false)
class AiControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private AiService aiService;

    @Test
    void shouldGenerateProposalSuccessfully() throws Exception {
        UUID userId = UUID.randomUUID();
        ProposalGenerateRequest request = new ProposalGenerateRequest("React Platform", "Description", List.of("React", "TypeScript"));
        ProposalGenerateResponse response = new ProposalGenerateResponse("Dear Hiring Manager, pitch content...", "High match");

        when(aiService.generateProposal(eq(userId), any(ProposalGenerateRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/ai/generate-proposal")
                        .header("X-User-Id", userId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.generatedPitch").value("Dear Hiring Manager, pitch content..."));
    }

    @Test
    void shouldAnalyzeSkillGapSuccessfully() throws Exception {
        UUID userId = UUID.randomUUID();
        SkillGapRequest request = new SkillGapRequest(List.of("Java", "Kafka"), List.of("Java"));
        SkillGapResponse response = new SkillGapResponse(50, List.of("Java"), List.of("Kafka"), "Moderate match");

        when(aiService.analyzeSkillGap(eq(userId), any(SkillGapRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/ai/skill-gap-analysis")
                        .header("X-User-Id", userId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.matchPercentage").value(50));
    }
}
