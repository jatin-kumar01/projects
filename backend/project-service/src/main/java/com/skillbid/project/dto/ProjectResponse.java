package com.skillbid.project.dto;

import com.skillbid.project.entity.ProjectStatus;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectResponse {

    private Long id;
    private Long clientId;
    private String title;
    private String description;
    private String category;
    private Double budgetMin;
    private Double budgetMax;
    private LocalDate deadline;
    private ProjectStatus status;
    private Set<String> requiredSkills;
    private Long acceptedFreelancerId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
