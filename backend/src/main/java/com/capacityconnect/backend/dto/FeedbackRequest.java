package com.capacityconnect.backend.dto;

public class FeedbackRequest {
    private Long courseId;
    private String courseTitle;
    private String learnerName;
    private String learnerEmail;
    private Integer rating;
    private String contentRelevance;
    private String feedbackText;

    public FeedbackRequest() {}

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public String getCourseTitle() { return courseTitle; }
    public void setCourseTitle(String courseTitle) { this.courseTitle = courseTitle; }

    public String getLearnerName() { return learnerName; }
    public void setLearnerName(String learnerName) { this.learnerName = learnerName; }

    public String getLearnerEmail() { return learnerEmail; }
    public void setLearnerEmail(String learnerEmail) { this.learnerEmail = learnerEmail; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }

    public String getContentRelevance() { return contentRelevance; }
    public void setContentRelevance(String contentRelevance) { this.contentRelevance = contentRelevance; }

    public String getFeedbackText() { return feedbackText; }
    public void setFeedbackText(String feedbackText) { this.feedbackText = feedbackText; }
}
