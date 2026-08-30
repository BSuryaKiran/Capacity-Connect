package com.capacityconnect.backend.controller;

import com.capacityconnect.backend.dto.ApiResponse;
import com.capacityconnect.backend.dto.AssessmentRequest;
import com.capacityconnect.backend.dto.AssessmentSubmitRequest;
import com.capacityconnect.backend.model.Assessment;
import com.capacityconnect.backend.model.AssessmentResult;
import com.capacityconnect.backend.model.User;
import com.capacityconnect.backend.service.AssessmentService;
import com.capacityconnect.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessments")
public class AssessmentController {

    private final AssessmentService assessmentService;
    private final UserService userService;

    public AssessmentController(AssessmentService assessmentService, UserService userService) {
        this.assessmentService = assessmentService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Assessment>>> getAllAssessments() {
        return ResponseEntity.ok(ApiResponse.ok("Assessments retrieved", assessmentService.getAllAssessments()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Assessment>> getAssessmentById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Assessment details", assessmentService.getAssessmentById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Assessment>> createAssessment(@RequestBody AssessmentRequest request, @RequestParam(required = false) String trainerEmail) {
        User trainer = null;
        if (trainerEmail != null) {
            trainer = userService.getAllUsers().stream()
                    .filter(u -> u.getEmail().equalsIgnoreCase(trainerEmail))
                    .findFirst()
                    .orElse(null);
        }
        Assessment created = assessmentService.createAssessment(request, trainer);
        return ResponseEntity.ok(ApiResponse.ok("Assessment created successfully", created));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAssessment(@PathVariable Long id) {
        assessmentService.deleteAssessment(id);
        return ResponseEntity.ok(ApiResponse.ok("Assessment deleted successfully", null));
    }

    @PostMapping("/submit")
    public ResponseEntity<ApiResponse<AssessmentResult>> submitAssessment(@RequestBody AssessmentSubmitRequest request) {
        AssessmentResult result = assessmentService.submitAssessment(request);
        return ResponseEntity.ok(ApiResponse.ok("Assessment submitted successfully", result));
    }

    @GetMapping("/results")
    public ResponseEntity<ApiResponse<List<AssessmentResult>>> getResults(@RequestParam(required = false) String learnerEmail, @RequestParam(required = false) String trainerEmail) {
        if (learnerEmail != null && !learnerEmail.isBlank()) {
            return ResponseEntity.ok(ApiResponse.ok("Learner results retrieved", assessmentService.getResultsForLearner(learnerEmail)));
        }
        if (trainerEmail != null && !trainerEmail.isBlank()) {
            return ResponseEntity.ok(ApiResponse.ok("Trainer results retrieved", assessmentService.getResultsForTrainer(trainerEmail)));
        }
        return ResponseEntity.ok(ApiResponse.ok("All assessment results retrieved", assessmentService.getAllResults()));
    }
}
