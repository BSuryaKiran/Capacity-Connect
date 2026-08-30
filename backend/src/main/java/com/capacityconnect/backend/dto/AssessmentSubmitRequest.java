package com.capacityconnect.backend.dto;

import java.util.Map;
import java.util.List;

public class AssessmentSubmitRequest {
    private Long assessmentId;
    private String learnerEmail;
    private String learnerName;
    // Question ID mapped to selected option indices or text
    private Map<Long, List<Integer>> answers;

    public AssessmentSubmitRequest() {}

    public Long getAssessmentId() { return assessmentId; }
    public void setAssessmentId(Long assessmentId) { this.assessmentId = assessmentId; }

    public String getLearnerEmail() { return learnerEmail; }
    public void setLearnerEmail(String learnerEmail) { this.learnerEmail = learnerEmail; }

    public String getLearnerName() { return learnerName; }
    public void setLearnerName(String learnerName) { this.learnerName = learnerName; }

    public Map<Long, List<Integer>> getAnswers() { return answers; }
    public void setAnswers(Map<Long, List<Integer>> answers) { this.answers = answers; }
}
