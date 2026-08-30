package com.capacityconnect.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class CapacityConnectBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(CapacityConnectBackendApplication.class, args);
        System.out.println("\n=======================================================");
        System.out.println("  CapacityConnect Spring Boot Backend is RUNNING!      ");
        System.out.println("  API URL: http://localhost:8080/api                   ");
        System.out.println("  H2 Console: http://localhost:8080/h2-console        ");
        System.out.println("=======================================================\n");
    }
}
