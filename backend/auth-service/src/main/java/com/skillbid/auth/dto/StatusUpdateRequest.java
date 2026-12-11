package com.skillbid.auth.dto;

import com.skillbid.auth.entity.AccountStatus;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StatusUpdateRequest {

    @NotNull(message = "Account status is required")
    private AccountStatus status;
}
