package com.capacityconnect.backend.dto;

import java.util.Map;
import java.util.List;

public class AssessmentSubmitRequest {
    private Object assessmentId;
    private String assessmentTitle;
    private String course;
    private String learnerEmail;
    private String learnerName;
    private String trainerName;
    private String trainerEmail;
    private Integer score;
    private Integer passingScore;
    private Boolean passed;
    private Integer totalQuestions;
    private Integer correctCount;
    private Map<Long, List<Integer>> answers;

    public AssessmentSubmitRequest() {}

    public Object getAssessmentId() { return assessmentId; }
    public void setAssessmentId(Object assessmentId) { this.assessmentId = assessmentId; }

    public Long getNumericAssessmentId() {
        if (assessmentId == null) return null;
        if (assessmentId instanceof Number) {
            return ((Number) assessmentId).longValue();
        }
        try {
            return Long.parseLong(assessmentId.toString());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public String getAssessmentTitle() { return assessmentTitle; }
    public void setAssessmentTitle(String assessmentTitle) { this.assessmentTitle = assessmentTitle; }

    public String getCourse() { return course; }
    public void setCourse(String course) { this.course = course; }

    public String getLearnerEmail() { return learnerEmail; }
    public void setLearnerEmail(String learnerEmail) { this.learnerEmail = learnerEmail; }

    public String getLearnerName() { return learnerName; }
    public void setLearnerName(String learnerName) { this.learnerName = learnerName; }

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

    public Map<Long, List<Integer>> getAnswers() { return answers; }
    public void setAnswers(Map<Long, List<Integer>> answers) { this.answers = answers; }
}
