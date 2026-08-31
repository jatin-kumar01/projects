package com.skillbid.gateway.filter;

import com.skillbid.common.security.SecurityConstants;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.mock.http.server.reactive.MockServerHttpRequest;
import org.springframework.mock.web.server.MockServerWebExchange;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class CorrelationIdFilterTest {

    private final CorrelationIdFilter filter = new CorrelationIdFilter();

    @Test
    void shouldInjectNewCorrelationIdWhenMissing() {
        MockServerHttpRequest request = MockServerHttpRequest.get("/api/v1/projects").build();
        MockServerWebExchange exchange = MockServerWebExchange.from(request);
        GatewayFilterChain chain = mock(GatewayFilterChain.class);

        when(chain.filter(any(ServerWebExchange.class))).thenReturn(Mono.empty());

        filter.filter(exchange, chain).block();

        ArgumentCaptor<ServerWebExchange> captor = ArgumentCaptor.forClass(ServerWebExchange.class);
        verify(chain).filter(captor.capture());

        ServerWebExchange capturedExchange = captor.getValue();
        String correlationId = capturedExchange.getRequest().getHeaders().getFirst(SecurityConstants.HEADER_CORRELATION_ID);

        assertNotNull(correlationId);
        assertFalse(correlationId.isBlank());
        assertEquals(correlationId, capturedExchange.getResponse().getHeaders().getFirst(SecurityConstants.HEADER_CORRELATION_ID));
    }

    @Test
    void shouldPreserveExistingCorrelationIdWhenPresent() {
        String existingCorrelationId = "test-correlation-uuid-1234";
        MockServerHttpRequest request = MockServerHttpRequest.get("/api/v1/projects")
                .header(SecurityConstants.HEADER_CORRELATION_ID, existingCorrelationId)
                .build();
        MockServerWebExchange exchange = MockServerWebExchange.from(request);
        GatewayFilterChain chain = mock(GatewayFilterChain.class);

        when(chain.filter(any(ServerWebExchange.class))).thenReturn(Mono.empty());

        filter.filter(exchange, chain).block();

        ArgumentCaptor<ServerWebExchange> captor = ArgumentCaptor.forClass(ServerWebExchange.class);
        verify(chain).filter(captor.capture());

        ServerWebExchange capturedExchange = captor.getValue();
        String correlationId = capturedExchange.getRequest().getHeaders().getFirst(SecurityConstants.HEADER_CORRELATION_ID);

        assertEquals(existingCorrelationId, correlationId);
        assertEquals(existingCorrelationId, capturedExchange.getResponse().getHeaders().getFirst(SecurityConstants.HEADER_CORRELATION_ID));
    }
}
