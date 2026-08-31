package com.skillbid.ai.service;

import com.skillbid.ai.dto.request.ProposalGenerateRequest;
import com.skillbid.ai.dto.request.SkillGapRequest;
import com.skillbid.ai.dto.response.ProposalGenerateResponse;
import com.skillbid.ai.dto.response.SkillGapResponse;

import java.util.UUID;

public interface AiService {
    ProposalGenerateResponse generateProposal(UUID userId, ProposalGenerateRequest request);
    SkillGapResponse analyzeSkillGap(UUID userId, SkillGapRequest request);
}
