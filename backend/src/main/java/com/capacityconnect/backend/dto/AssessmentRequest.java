package com.capacityconnect.backend.dto;

import java.util.List;

public class AssessmentRequest {
    private String title;
    private String course;
    private Integer duration;
    private Integer passingScore;
    private String difficulty;
    private String competency;
    private String description;
    private String dueDate;
    private List<QuestionDTO> questions;

    public static class QuestionDTO {
        private String question;
        private String type;
        private List<String> options;
        private List<Integer> correctIndices;
        private String explanation;

        public QuestionDTO() {}

        public String getQuestion() { return question; }
        public void setQuestion(String question) { this.question = question; }

        public String getType() { return type; }
        public void setType(String type) { this.type = type; }

        public List<String> getOptions() { return options; }
        public void setOptions(List<String> options) { this.options = options; }

        public List<Integer> getCorrectIndices() { return correctIndices; }
        public void setCorrectIndices(List<Integer> correctIndices) { this.correctIndices = correctIndices; }

        public String getExplanation() { return explanation; }
        public void setExplanation(String explanation) { this.explanation = explanation; }
    }

    public AssessmentRequest() {}

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCourse() { return course; }
    public void setCourse(String course) { this.course = course; }

    public Integer getDuration() { return duration; }
    public void setDuration(Integer duration) { this.duration = duration; }

    public Integer getPassingScore() { return passingScore; }
    public void setPassingScore(Integer passingScore) { this.passingScore = passingScore; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getCompetency() { return competency; }
    public void setCompetency(String competency) { this.competency = competency; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDueDate() { return dueDate; }
    public void setDueDate(String dueDate) { this.dueDate = dueDate; }

    public List<QuestionDTO> getQuestions() { return questions; }
    public void setQuestions(List<QuestionDTO> questions) { this.questions = questions; }
}
