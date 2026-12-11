package com.skillbid.auth.dto;

import lombok.*;

import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FreelancerProfileDto {

    private Long userId;
    private String fullName;
    private String email;
    private String title;
    private String overview;
    private Double hourlyRate;
    private String githubUrl;
    private String portfolioUrl;
    private Set<String> skills;
}
