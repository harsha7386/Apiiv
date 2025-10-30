package com.apiiv;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.CrossOrigin;

@SpringBootApplication
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class ApiivBackendApplication {
    public static void main(String[] args) {
        SpringApplication.run(ApiivBackendApplication.class, args);
        System.out.println("🚀 APIIV Backend Server Started Successfully!");
        System.out.println("📊 API Base URL: http://localhost:8080/api");
        System.out.println("🔍 Health Check: http://localhost:8080/api/health");
    }
}