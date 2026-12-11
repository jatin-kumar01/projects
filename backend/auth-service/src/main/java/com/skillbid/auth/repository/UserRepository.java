package com.skillbid.auth.repository;

import com.skillbid.auth.entity.AccountStatus;
import com.skillbid.auth.entity.Role;
import com.skillbid.auth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findByRolesContaining(Role role);

    List<User> findByStatus(AccountStatus status);
}
