package com.example.device.config; // Asigură-te că schimbi pachetul pentru fiecare microserviciu!

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**") // Se aplică la toate rutele (ex: /api/auth, /api/users)
                .allowedOrigins("http://localhost:3000", "http://192.168.1.134:3000") // Permite serverul React
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Metodele HTTP permise
                .allowedHeaders("*") // Permite toate headerele (inclusiv "Authorization")
                .allowCredentials(true);
    }
}