package com.skillbid.project.dto;

import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectRequest {

    @NotBlank(message = "Title is required")
    @Size(min = 5, max = 150, message = "Title must be between 5 and 150 characters")
    private String title;

    @NotBlank(message = "Description is required")
    @Size(min = 20, message = "Description must be at least 20 characters")
    private String description;

    @NotBlank(message = "Category is required")
    private String category;

    @NotNull(message = "Minimum budget is required")
    @Positive(message = "Minimum budget must be greater than 0")
    private Double budgetMin;

    @NotNull(message = "Maximum budget is required")
    @Positive(message = "Maximum budget must be greater than 0")
    private Double budgetMax;

    @Future(message = "Deadline must be in the future")
    private LocalDate deadline;

    @NotEmpty(message = "At least one skill must be specified")
    private Set<String> requiredSkills;
}
