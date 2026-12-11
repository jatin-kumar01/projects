package com.skillbid.contract.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WorkSubmissionRequest {

    @NotBlank(message = "Submission notes or delivery links are required")
    private String submissionNotes;
}
