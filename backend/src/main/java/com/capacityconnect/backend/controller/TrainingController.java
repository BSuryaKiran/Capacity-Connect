package com.capacityconnect.backend.controller;

import com.capacityconnect.backend.dto.ApiResponse;
import com.capacityconnect.backend.dto.TrainingRequest;
import com.capacityconnect.backend.model.TrainingSession;
import com.capacityconnect.backend.model.User;
import com.capacityconnect.backend.service.TrainingService;
import com.capacityconnect.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trainings")
public class TrainingController {

    private final TrainingService trainingService;
    private final UserService userService;

    public TrainingController(TrainingService trainingService, UserService userService) {
        this.trainingService = trainingService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<TrainingSession>>> getAllTrainings() {
        return ResponseEntity.ok(ApiResponse.ok("Training sessions retrieved", trainingService.getAllTrainings()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TrainingSession>> getTrainingById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Training session details", trainingService.getTrainingById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<TrainingSession>> scheduleTraining(@RequestBody TrainingRequest request, @RequestParam(required = false) String trainerEmail) {
        User trainer = null;
        if (trainerEmail != null) {
            trainer = userService.getAllUsers().stream()
                    .filter(u -> u.getEmail().equalsIgnoreCase(trainerEmail))
                    .findFirst()
                    .orElse(null);
        }
        TrainingSession created = trainingService.scheduleTraining(request, trainer);
        return ResponseEntity.ok(ApiResponse.ok("Training workshop scheduled successfully", created));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTraining(@PathVariable Long id) {
        trainingService.deleteTraining(id);
        return ResponseEntity.ok(ApiResponse.ok("Training session deleted successfully", null));
    }

    @PostMapping("/{id}/attend")
    public ResponseEntity<ApiResponse<TrainingSession>> registerAttendee(@PathVariable Long id) {
        TrainingSession updated = trainingService.registerAttendee(id);
        return ResponseEntity.ok(ApiResponse.ok("Registered for training workshop", updated));
    }
}
