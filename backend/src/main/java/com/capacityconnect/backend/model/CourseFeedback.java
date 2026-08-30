package com.capacityconnect.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "course_feedback")
public class CourseFeedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long courseId;
    private String courseTitle;
    private String learnerName;
    private String learnerEmail;
    private Integer rating;
    private String contentRelevance;

    @Column(length = 1500)
    private String feedbackText;

    private String submittedAt;

    public CourseFeedback() {}

    public CourseFeedback(Long courseId, String courseTitle, String learnerName, String learnerEmail, Integer rating, String contentRelevance, String feedbackText, String submittedAt) {
        this.courseId = courseId;
        this.courseTitle = courseTitle;
        this.learnerName = learnerName;
        this.learnerEmail = learnerEmail;
        this.rating = rating;
        this.contentRelevance = contentRelevance;
        this.feedbackText = feedbackText;
        this.submittedAt = submittedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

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

    public String getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(String submittedAt) { this.submittedAt = submittedAt; }
}
