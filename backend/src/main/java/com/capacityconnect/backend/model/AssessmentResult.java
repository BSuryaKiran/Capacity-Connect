package com.capacityconnect.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "assessment_results")
public class AssessmentResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long assessmentId;
    private String assessmentTitle;
    private String course;
    private String learnerName;
    private String learnerEmail;
    private String trainerName;
    private String trainerEmail;
    private Integer score;
    private Integer passingScore;
    private Boolean passed;
    private Integer totalQuestions;
    private Integer correctCount;
    private String submittedAt;

    public AssessmentResult() {}

    public AssessmentResult(Long assessmentId, String assessmentTitle, String course, String learnerName, String learnerEmail, String trainerName, String trainerEmail, Integer score, Integer passingScore, Boolean passed, Integer totalQuestions, Integer correctCount, String submittedAt) {
        this.assessmentId = assessmentId;
        this.assessmentTitle = assessmentTitle;
        this.course = course;
        this.learnerName = learnerName;
        this.learnerEmail = learnerEmail;
        this.trainerName = trainerName;
        this.trainerEmail = trainerEmail;
        this.score = score;
        this.passingScore = passingScore;
        this.passed = passed;
        this.totalQuestions = totalQuestions;
        this.correctCount = correctCount;
        this.submittedAt = submittedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getAssessmentId() { return assessmentId; }
    public void setAssessmentId(Long assessmentId) { this.assessmentId = assessmentId; }

    public String getAssessmentTitle() { return assessmentTitle; }
    public void setAssessmentTitle(String assessmentTitle) { this.assessmentTitle = assessmentTitle; }

    public String getCourse() { return course; }
    public void setCourse(String course) { this.course = course; }

    public String getLearnerName() { return learnerName; }
    public void setLearnerName(String learnerName) { this.learnerName = learnerName; }

    public String getLearnerEmail() { return learnerEmail; }
    public void setLearnerEmail(String learnerEmail) { this.learnerEmail = learnerEmail; }

    public String getTrainerName() { return trainerName; }
    public void setTrainerName(String trainerName) { this.trainerName = trainerName; }

    public String getTrainerEmail() { return trainerEmail; }
    public void setTrainerEmail(String trainerEmail) { this.trainerEmail = trainerEmail; }

    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }

    public Integer getPassingScore() { return passingScore; }
    public void setPassingScore(Integer passingScore) { this.passingScore = passingScore; }

    public Boolean getPassed() { return passed; }
    public void setPassed(Boolean passed) { this.passed = passed; }

    public Integer getTotalQuestions() { return totalQuestions; }
    public void setTotalQuestions(Integer totalQuestions) { this.totalQuestions = totalQuestions; }

    public Integer getCorrectCount() { return correctCount; }
    public void setCorrectCount(Integer correctCount) { this.correctCount = correctCount; }

    public String getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(String submittedAt) { this.submittedAt = submittedAt; }
}
