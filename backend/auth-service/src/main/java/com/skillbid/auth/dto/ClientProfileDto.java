package com.skillbid.auth.dto;

import com.skillbid.auth.entity.AccountStatus;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClientProfileDto {

    private Long userId;
    private String fullName;
    private String email;
    private String companyName;
    private String industry;
    private String websiteUrl;
    private String companyDescription;
    private AccountStatus status;
}
