package com.skillbid.gateway;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@TestPropertySource(properties = {
    "eureka.client.enabled=false",
    "eureka.client.registerWithEureka=false",
    "eureka.client.fetchRegistry=false"
})
class GatewayApplicationTests {

    @Test
    void contextLoads() {
    }
}
