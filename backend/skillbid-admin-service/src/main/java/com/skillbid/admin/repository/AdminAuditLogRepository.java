package com.skillbid.admin.repository;

import com.skillbid.admin.entity.AdminAuditLogEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AdminAuditLogRepository extends JpaRepository<AdminAuditLogEntity, UUID> {
    List<AdminAuditLogEntity> findByAdminIdOrderByCreatedAtDesc(UUID adminId);
}
