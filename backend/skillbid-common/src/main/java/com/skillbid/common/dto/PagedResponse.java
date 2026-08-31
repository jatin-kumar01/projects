package com.skillbid.common.dto;

import java.util.List;

/**
 * Standardized Paginated Response DTO across SkillBid Microservices.
 */
public record PagedResponse<T>(
        List<T> content,
        int page,
        int size,
        long totalElements,
        int totalPages,
        boolean last
) {
    public static <T> PagedResponse<T> of(List<T> content, int page, int size, long totalElements, int totalPages, boolean last) {
        return new PagedResponse<>(content, page, size, totalElements, totalPages, last);
    }
}
