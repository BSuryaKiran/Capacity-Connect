package com.capacityconnect.backend.service;

import com.capacityconnect.backend.dto.CourseRequest;
import com.capacityconnect.backend.dto.FeedbackRequest;
import com.capacityconnect.backend.model.Course;
import com.capacityconnect.backend.model.CourseFeedback;
import com.capacityconnect.backend.model.CourseModule;
import com.capacityconnect.backend.model.User;
import com.capacityconnect.backend.repository.CourseFeedbackRepository;
import com.capacityconnect.backend.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final CourseFeedbackRepository feedbackRepository;

    public CourseService(CourseRepository courseRepository, CourseFeedbackRepository feedbackRepository) {
        this.courseRepository = courseRepository;
        this.feedbackRepository = feedbackRepository;
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id).orElseThrow(() -> new RuntimeException("Course not found with id " + id));
    }

    public Course createCourse(CourseRequest request, User trainer) {
        Course course = new Course(
                request.getTitle().trim(),
                request.getCategory() != null ? request.getCategory() : "Professional Development",
                request.getLevel() != null ? request.getLevel() : "Intermediate",
                request.getTargetCompetency() != null ? request.getTargetCompetency() : "Leadership & Governance",
                request.getDescription() != null ? request.getDescription().trim() : "Comprehensive training curriculum.",
                request.getPrerequisites() != null ? request.getPrerequisites().trim() : "Open to all learners.",
                request.getDuration() != null ? request.getDuration() : "12 hours",
                trainer != null ? trainer.getName() : "Assigned Trainer",
                trainer != null ? trainer.getEmail() : "trainer@capacityconnect.gov.in",
                0,
                0,
                true
        );

        if (request.getMaxEnrolled() != null) {
            course.setMaxEnrolled(request.getMaxEnrolled());
        }

        if (request.getModules() != null && !request.getModules().isEmpty()) {
            for (CourseRequest.ModuleDTO dto : request.getModules()) {
                CourseModule module = new CourseModule(
                        dto.getTitle() != null ? dto.getTitle().trim() : "Core Study Topic",
                        dto.getDuration() != null ? dto.getDuration().trim() : "2.5 hrs",
                        dto.getTopics() != null ? dto.getTopics().trim() : "Lecture materials and exercises."
                );
                course.addModule(module);
            }
        } else {
            course.addModule(new CourseModule("Module 1: Foundations", "2.5 hrs", "Core concepts"));
            course.addModule(new CourseModule("Module 2: Practice & Case Study", "3.0 hrs", "Practical exercises"));
        }

        return courseRepository.save(course);
    }

    public Course enrollLearner(Long courseId) {
        Course course = getCourseById(courseId);
        course.setLearners((course.getLearners() != null ? course.getLearners() : 0) + 1);
        return courseRepository.save(course);
    }

    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }

    public CourseFeedback submitFeedback(FeedbackRequest request) {
        String today = LocalDate.now().format(DateTimeFormatter.ofPattern("MMM dd, yyyy"));
        CourseFeedback feedback = new CourseFeedback(
                request.getCourseId(),
                request.getCourseTitle() != null ? request.getCourseTitle() : "Course Feedback",
                request.getLearnerName() != null ? request.getLearnerName() : "Trainee",
                request.getLearnerEmail(),
                request.getRating() != null ? request.getRating() : 5,
                request.getContentRelevance() != null ? request.getContentRelevance() : "Extremely Relevant",
                request.getFeedbackText() != null ? request.getFeedbackText().trim() : "",
                today
        );
        return feedbackRepository.save(feedback);
    }

    public List<CourseFeedback> getFeedbackForCourse(Long courseId) {
        return feedbackRepository.findByCourseId(courseId);
    }

    public List<CourseFeedback> getAllFeedback() {
        return feedbackRepository.findAll();
    }
}
