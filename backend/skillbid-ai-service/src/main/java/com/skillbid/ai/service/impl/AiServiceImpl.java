package com.skillbid.ai.service.impl;

import com.skillbid.ai.dto.request.ProposalGenerateRequest;
import com.skillbid.ai.dto.request.SkillGapRequest;
import com.skillbid.ai.dto.response.ProposalGenerateResponse;
import com.skillbid.ai.dto.response.SkillGapResponse;
import com.skillbid.ai.entity.AiGenerationEntity;
import com.skillbid.ai.repository.AiGenerationRepository;
import com.skillbid.ai.service.AiService;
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
public class AiServiceImpl implements AiService {

    private final AiGenerationRepository aiGenerationRepository;

    @Override
    @Transactional
    public ProposalGenerateResponse generateProposal(UUID userId, ProposalGenerateRequest request) {
        log.info("Generating AI Proposal for User ID: {} for Project: {}", userId, request.projectTitle());

        String skillsListStr = String.join(", ", request.freelancerSkills());
        String generatedPitch = String.format(
                "Dear Hiring Manager,\n\n" +
                "I am excited to submit my proposal for '%s'. With proven expertise in %s, " +
                "I specialize in building scalable, production-ready solutions tailored to requirements like:\n" +
                "\"%s\"\n\n" +
                "I bring hands-on experience in architecture design, performance tuning, and clean code practices. " +
                "I am available to start immediately and look forward to discussing the implementation roadmap with your team.\n\n" +
                "Best regards,\nVerified Freelancer Partner",
                request.projectTitle(),
                skillsListStr,
                request.projectDescription().length() > 150 ? request.projectDescription().substring(0, 150) + "..." : request.projectDescription()
        );

        String highlights = "High skill alignment (" + skillsListStr + "), experienced in requested domain.";

        // Save audit entry
        AiGenerationEntity audit = AiGenerationEntity.builder()
                .userId(userId)
                .featureType("PROPOSAL_GENERATOR")
                .inputPrompt(request.projectTitle() + " | " + skillsListStr)
                .generatedOutput(generatedPitch)
                .build();
        aiGenerationRepository.save(audit);

        return new ProposalGenerateResponse(generatedPitch, highlights);
    }

    @Override
    @Transactional
    public SkillGapResponse analyzeSkillGap(UUID userId, SkillGapRequest request) {
        log.info("Analyzing AI Skill Gap for User ID: {}", userId);

        List<String> required = request.requiredSkills() != null ? request.requiredSkills() : List.of();
        List<String> freelancer = request.freelancerSkills() != null ? request.freelancerSkills() : List.of();

        List<String> matched = new ArrayList<>();
        List<String> missing = new ArrayList<>();

        for (String req : required) {
            boolean hasSkill = freelancer.stream()
                    .anyMatch(f -> f.equalsIgnoreCase(req.trim()));
            if (hasSkill) {
                matched.add(req);
            } else {
                missing.add(req);
            }
        }

        int total = required.size();
        int matchScore = total > 0 ? (int) Math.round(((double) matched.size() / total) * 100) : 100;

        String recommendation;
        if (matchScore >= 80) {
            recommendation = "Excellent skill alignment! You meet over 80% of project requirements. High probability of proposal selection.";
        } else if (matchScore >= 50) {
            recommendation = "Moderate skill alignment. Consider highlighting your matched skills (" + String.join(", ", matched) + ") and experience with related technologies.";
        } else {
            recommendation = "Low skill alignment. We recommend reviewing missing skills (" + String.join(", ", missing) + ") or completing certification courses before bidding.";
        }

        // Save audit entry
        AiGenerationEntity audit = AiGenerationEntity.builder()
                .userId(userId)
                .featureType("SKILL_GAP_ANALYSIS")
                .inputPrompt("Req: " + String.join(",", required) + " | Free: " + String.join(",", freelancer))
                .generatedOutput("Score: " + matchScore + "% | Missing: " + String.join(",", missing))
                .build();
        aiGenerationRepository.save(audit);

        return new SkillGapResponse(matchScore, matched, missing, recommendation);
    }
}
