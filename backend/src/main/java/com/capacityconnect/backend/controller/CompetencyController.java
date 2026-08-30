package com.capacityconnect.backend.controller;

import com.capacityconnect.backend.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/competencies")
public class CompetencyController {

    private static final List<Map<String, Object>> COMPETENCY_MAPPING = Arrays.asList(
            Map.of(
                    "subject", "Leadership & Strategic Governance",
                    "trainers", Arrays.asList(
                            Map.of("name", "Sarah Williams", "rating", 4.9, "experience", "8 yrs", "department", "Leadership Academy", "available", true),
                            Map.of("name", "Dr. Rajesh Varma", "rating", 4.8, "experience", "12 yrs", "department", "Public Policy", "available", true)
                    )
            ),
            Map.of(
                    "subject", "Digital Transformation & AI in Public Service",
                    "trainers", Arrays.asList(
                            Map.of("name", "Dr. Anita Desai", "rating", 4.9, "experience", "6 yrs", "department", "Digital India Mission", "available", true),
                            Map.of("name", "Ananya Sharma", "rating", 4.7, "experience", "7 yrs", "department", "Urban Digital Lab", "available", false)
                    )
            ),
            Map.of(
                    "subject", "Public Financial Management & Budget Audits",
                    "trainers", Arrays.asList(
                            Map.of("name", "Rajesh Kumar", "rating", 4.9, "experience", "12 yrs", "department", "Finance Division", "available", true),
                            Map.of("name", "Vikram Mehta", "rating", 4.6, "experience", "5 yrs", "department", "Audit Bureau", "available", true)
                    )
            )
    );

    @GetMapping
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getCompetencies() {
        return ResponseEntity.ok(ApiResponse.ok("Competency mapping retrieved", COMPETENCY_MAPPING));
    }

    @GetMapping("/trainers")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getSuitableTrainers(@RequestParam String subject) {
        for (Map<String, Object> item : COMPETENCY_MAPPING) {
            String itemSubject = (String) item.get("subject");
            if (itemSubject.toLowerCase().contains(subject.toLowerCase()) || subject.toLowerCase().contains(itemSubject.toLowerCase())) {
                @SuppressWarnings("unchecked")
                List<Map<String, Object>> trainers = (List<Map<String, Object>>) item.get("trainers");
                return ResponseEntity.ok(ApiResponse.ok("Suitable trainers retrieved", trainers));
            }
        }
        @SuppressWarnings("unchecked")
        List<Map<String, Object>> defaultTrainers = (List<Map<String, Object>>) COMPETENCY_MAPPING.get(0).get("trainers");
        return ResponseEntity.ok(ApiResponse.ok("Suitable trainers retrieved", defaultTrainers));
    }
}
