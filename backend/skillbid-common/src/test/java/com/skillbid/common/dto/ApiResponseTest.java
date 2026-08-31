package com.skillbid.common.dto;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ApiResponseTest {

    @Test
    void shouldCreateSuccessResponse() {
        ApiResponse<String> response = ApiResponse.success("Data loaded", "Hello World");

        assertTrue(response.success());
        assertEquals("Data loaded", response.message());
        assertEquals("Hello World", response.data());
        assertNull(response.errors());
        assertNotNull(response.timestamp());
    }

    @Test
    void shouldCreateErrorResponse() {
        ApiResponse<Void> response = ApiResponse.error("Error occurred");

        assertFalse(response.success());
        assertEquals("Error occurred", response.message());
        assertNull(response.data());
        assertEquals(1, response.errors().size());
        assertEquals("Error occurred", response.errors().get(0));
    }
}
