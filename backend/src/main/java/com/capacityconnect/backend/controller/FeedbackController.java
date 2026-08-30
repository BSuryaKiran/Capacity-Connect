package com.capacityconnect.backend.controller;

import com.capacityconnect.backend.dto.ApiResponse;
import com.capacityconnect.backend.dto.FeedbackRequest;
import com.capacityconnect.backend.model.CourseFeedback;
import com.capacityconnect.backend.service.CourseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final CourseService courseService;

    public FeedbackController(CourseService courseService) {
        this.courseService = courseService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CourseFeedback>> submitFeedback(@RequestBody FeedbackRequest request) {
        CourseFeedback feedback = courseService.submitFeedback(request);
        return ResponseEntity.ok(ApiResponse.ok("Feedback submitted successfully", feedback));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<ApiResponse<List<CourseFeedback>>> getFeedbackForCourse(@PathVariable Long courseId) {
        return ResponseEntity.ok(ApiResponse.ok("Course feedback retrieved", courseService.getFeedbackForCourse(courseId)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CourseFeedback>>> getAllFeedback() {
        return ResponseEntity.ok(ApiResponse.ok("All feedback retrieved", courseService.getAllFeedback()));
    }
}
