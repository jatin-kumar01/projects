package com.skillbid.gateway.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("SkillBid Microservices API Gateway")
                        .version("v4.1")
                        .description("Central API Gateway Edge Service documentation for SkillBid platform.")
                        .license(new License().name("Apache 2.0").url("https://springdoc.org")));
    }
}
