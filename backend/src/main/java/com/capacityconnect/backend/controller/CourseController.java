package com.capacityconnect.backend.controller;

import com.capacityconnect.backend.dto.ApiResponse;
import com.capacityconnect.backend.dto.CourseRequest;
import com.capacityconnect.backend.model.Course;
import com.capacityconnect.backend.model.User;
import com.capacityconnect.backend.service.CourseService;
import com.capacityconnect.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService courseService;
    private final UserService userService;

    public CourseController(CourseService courseService, UserService userService) {
        this.courseService = courseService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Course>>> getAllCourses() {
        return ResponseEntity.ok(ApiResponse.ok("Courses retrieved", courseService.getAllCourses()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Course>> getCourseById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Course details", courseService.getCourseById(id)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Course>> createCourse(@RequestBody CourseRequest request, @RequestParam(required = false) String trainerEmail) {
        User trainer = null;
        if (trainerEmail != null) {
            trainer = userService.getAllUsers().stream()
                    .filter(u -> u.getEmail().equalsIgnoreCase(trainerEmail))
                    .findFirst()
                    .orElse(null);
        }
        Course created = courseService.createCourse(request, trainer);
        return ResponseEntity.ok(ApiResponse.ok("Course created successfully", created));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
        return ResponseEntity.ok(ApiResponse.ok("Course deleted successfully", null));
    }

    @PostMapping("/{id}/enroll")
    public ResponseEntity<ApiResponse<Course>> enrollLearner(@PathVariable Long id) {
        Course updated = courseService.enrollLearner(id);
        return ResponseEntity.ok(ApiResponse.ok("Enrolled in course successfully", updated));
    }
}
