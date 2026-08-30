package com.capacityconnect.backend.controller;

import com.capacityconnect.backend.dto.ApiResponse;
import com.capacityconnect.backend.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/learner")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getLearnerDashboard(@RequestParam(required = false, defaultValue = "learner@capacityconnect.gov.in") String email) {
        return ResponseEntity.ok(ApiResponse.ok("Learner dashboard data retrieved", dashboardService.getLearnerDashboard(email)));
    }

    @GetMapping("/trainer")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getTrainerDashboard(@RequestParam(required = false, defaultValue = "trainer@capacityconnect.gov.in") String email) {
        return ResponseEntity.ok(ApiResponse.ok("Trainer dashboard data retrieved", dashboardService.getTrainerDashboard(email)));
    }

    @GetMapping("/admin")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getAdminDashboard() {
        return ResponseEntity.ok(ApiResponse.ok("Admin dashboard data retrieved", dashboardService.getAdminDashboard()));
    }
}
