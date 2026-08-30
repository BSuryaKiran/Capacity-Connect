package com.capacityconnect.backend.service;

import com.capacityconnect.backend.dto.AssessmentRequest;
import com.capacityconnect.backend.dto.AssessmentSubmitRequest;
import com.capacityconnect.backend.model.*;
import com.capacityconnect.backend.repository.AssessmentRepository;
import com.capacityconnect.backend.repository.AssessmentResultRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

@Service
public class AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final AssessmentResultRepository resultRepository;

    public AssessmentService(AssessmentRepository assessmentRepository, AssessmentResultRepository resultRepository) {
        this.assessmentRepository = assessmentRepository;
        this.resultRepository = resultRepository;
    }

    public List<Assessment> getAllAssessments() {
        return assessmentRepository.findAll();
    }

    public Assessment getAssessmentById(Long id) {
        return assessmentRepository.findById(id).orElseThrow(() -> new RuntimeException("Assessment not found"));
    }

    public Assessment createAssessment(AssessmentRequest request, User trainer) {
        Assessment assessment = new Assessment(
                request.getTitle().trim(),
                request.getCourse() != null ? request.getCourse() : "Core Skills",
                request.getDuration() != null ? request.getDuration() : 20,
                request.getPassingScore() != null ? request.getPassingScore() : 70,
                request.getDifficulty() != null ? request.getDifficulty() : "Intermediate",
                request.getCompetency() != null ? request.getCompetency() : "Leadership & Strategy",
                request.getDescription() != null ? request.getDescription().trim() : "Competency evaluation.",
                request.getDueDate() != null ? request.getDueDate() : "2026-09-15",
                trainer != null ? trainer.getName() : "Course Instructor",
                trainer != null ? trainer.getEmail() : "trainer@capacityconnect.gov.in",
                true
        );

        if (request.getQuestions() != null && !request.getQuestions().isEmpty()) {
            for (AssessmentRequest.QuestionDTO dto : request.getQuestions()) {
                Question question = new Question(
                        dto.getQuestion().trim(),
                        dto.getType() != null ? dto.getType() : "single",
                        dto.getOptions(),
                        dto.getCorrectIndices(),
                        dto.getExplanation()
                );
                assessment.addQuestion(question);
            }
        }

        return assessmentRepository.save(assessment);
    }

    public AssessmentResult submitAssessment(AssessmentSubmitRequest request) {
        Assessment assessment = getAssessmentById(request.getAssessmentId());
        List<Question> questions = assessment.getQuestions();

        int correctCount = 0;
        int totalQuestions = questions != null ? questions.size() : 1;

        Map<Long, List<Integer>> userAnswers = request.getAnswers();
        if (questions != null && userAnswers != null) {
            for (Question q : questions) {
                List<Integer> selected = userAnswers.get(q.getId());
                if (selected != null && selected.equals(q.getCorrectIndices())) {
                    correctCount++;
                }
            }
        }

        int score = totalQuestions > 0 ? (int) Math.round(((double) correctCount / totalQuestions) * 100) : 100;
        boolean passed = score >= assessment.getPassingScore();

        String today = LocalDate.now().format(DateTimeFormatter.ofPattern("MMM dd, yyyy"));
        AssessmentResult result = new AssessmentResult(
                assessment.getId(),
                assessment.getTitle(),
                assessment.getCourse(),
                request.getLearnerName() != null ? request.getLearnerName() : "Alex Johnson",
                request.getLearnerEmail() != null ? request.getLearnerEmail() : "learner@capacityconnect.gov.in",
                assessment.getTrainerName(),
                assessment.getTrainerEmail(),
                score,
                assessment.getPassingScore(),
                passed,
                totalQuestions,
                correctCount,
                today
        );

        return resultRepository.save(result);
    }

    public List<AssessmentResult> getAllResults() {
        return resultRepository.findAll();
    }

    public List<AssessmentResult> getResultsForLearner(String email) {
        return resultRepository.findByLearnerEmailIgnoreCase(email);
    }

    public List<AssessmentResult> getResultsForTrainer(String email) {
        return resultRepository.findByTrainerEmailIgnoreCase(email);
    }
}
