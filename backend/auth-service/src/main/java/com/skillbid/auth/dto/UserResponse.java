package com.skillbid.auth.dto;

import com.skillbid.auth.entity.AccountStatus;
import lombok.*;

import java.time.LocalDateTime;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponse {

    private Long id;
    private String email;
    private String fullName;
    private String phoneNumber;
    private AccountStatus status;
    private Set<String> roles;
    private LocalDateTime createdAt;
}
