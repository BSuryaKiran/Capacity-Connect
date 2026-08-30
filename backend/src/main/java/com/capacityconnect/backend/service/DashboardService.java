package com.capacityconnect.backend.service;

import com.capacityconnect.backend.repository.*;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final TrainingSessionRepository trainingRepository;
    private final AssessmentRepository assessmentRepository;
    private final AssessmentResultRepository resultRepository;

    public DashboardService(
            UserRepository userRepository,
            CourseRepository courseRepository,
            TrainingSessionRepository trainingRepository,
            AssessmentRepository assessmentRepository,
            AssessmentResultRepository resultRepository) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.trainingRepository = trainingRepository;
        this.assessmentRepository = assessmentRepository;
        this.resultRepository = resultRepository;
    }

    public Map<String, Object> getLearnerDashboard(String email) {
        Map<String, Object> data = new HashMap<>();
        data.put("enrolledCoursesCount", 3);
        data.put("completedCoursesCount", 1);
        data.put("overallProgressPercentage", 68);
        data.put("certificatesEarnedCount", 2);
        data.put("courses", courseRepository.findAll());
        data.put("trainings", trainingRepository.findAll());
        return data;
    }

    public Map<String, Object> getTrainerDashboard(String email) {
        Map<String, Object> data = new HashMap<>();
        data.put("activeCourses", courseRepository.count());
        data.put("scheduledWorkshops", trainingRepository.count());
        data.put("totalLearnersTrained", 148);
        data.put("pendingEvaluations", resultRepository.count());
        data.put("courses", courseRepository.findAll());
        data.put("trainings", trainingRepository.findAll());
        data.put("assessmentResults", resultRepository.findAll());
        return data;
    }

    public Map<String, Object> getAdminDashboard() {
        Map<String, Object> data = new HashMap<>();
        data.put("totalUsers", userRepository.count());
        data.put("activeLearners", userRepository.findByRole("Learner").size());
        data.put("certifiedTrainers", userRepository.findByRole("Trainer").size());
        data.put("activeCourses", courseRepository.count());
        data.put("trainingPrograms", trainingRepository.count());
        data.put("users", userRepository.findAll());
        data.put("courses", courseRepository.findAll());
        data.put("trainings", trainingRepository.findAll());
        return data;
    }
}
