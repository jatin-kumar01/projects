package com.skillbid.auth.dto;

import com.skillbid.auth.entity.AccountStatus;
import lombok.*;

import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponse {

    private String token;
    @Builder.Default
    private String type = "Bearer";
    private Long id;
    private String email;
    private String fullName;
    private AccountStatus status;
    private Set<String> roles;
}
