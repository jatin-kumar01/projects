package com.skillbid.profile.repository;

import com.skillbid.profile.entity.ClientProfileEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ClientProfileRepository extends JpaRepository<ClientProfileEntity, UUID> {
    Optional<ClientProfileEntity> findByUserId(UUID userId);
    boolean existsByUserId(UUID userId);
}
