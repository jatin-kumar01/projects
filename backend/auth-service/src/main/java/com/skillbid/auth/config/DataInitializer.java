
package com.skillbid.auth.config;

import com.skillbid.auth.entity.AccountStatus;
import com.skillbid.auth.entity.Role;
import com.skillbid.auth.entity.User;
import com.skillbid.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Collections;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.reset-password:false}")
    private boolean resetAdminPassword;

    @Override
    public void run(String... args) {

        String adminEmail = "admin@skillbid.com";

        User admin = userRepository.findByEmail(adminEmail)
                .orElse(null);

        if (admin == null) {

            admin = User.builder()
                    .fullName("SkillBid Admin")
                    .email(adminEmail)
                    .password(passwordEncoder.encode("Admin@123"))
                    .phoneNumber("0000000000")
                    .status(AccountStatus.APPROVED)
                    .roles(Collections.singleton(Role.ROLE_ADMIN))
                    .build();

            userRepository.save(admin);

            System.out.println("Default Admin created successfully.");

        } else if (resetAdminPassword) {

            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setStatus(AccountStatus.APPROVED);
            admin.setRoles(Collections.singleton(Role.ROLE_ADMIN));

            userRepository.save(admin);

            System.out.println("Admin password and role reset successfully.");
        }
    }
}
