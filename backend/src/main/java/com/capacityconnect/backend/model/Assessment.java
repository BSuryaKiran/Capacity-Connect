package com.capacityconnect.backend.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "assessments")
public class Assessment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String course;
    private Integer duration = 20;
    private Integer passingScore = 70;
    private String difficulty = "Intermediate";
    private String status = "available";
    private String competency;

    @Column(length = 1500)
    private String description;

    private String dueDate;
    private String format = "MCQ Questionnaire";
    private String trainerName;
    private String trainerEmail;
    private Boolean isTrainerAdded = false;

    @OneToMany(mappedBy = "assessment", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JsonManagedReference
    private List<Question> questions = new ArrayList<>();

    public Assessment() {}

    public Assessment(String title, String course, Integer duration, Integer passingScore, String difficulty, String competency, String description, String dueDate, String trainerName, String trainerEmail, Boolean isTrainerAdded) {
        this.title = title;
        this.course = course;
        this.duration = duration;
        this.passingScore = passingScore;
        this.difficulty = difficulty;
        this.competency = competency;
        this.description = description;
        this.dueDate = dueDate;
        this.trainerName = trainerName;
        this.trainerEmail = trainerEmail;
        this.isTrainerAdded = isTrainerAdded;
    }

    public void addQuestion(Question question) {
        questions.add(question);
        question.setAssessment(this);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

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

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getCompetency() { return competency; }
    public void setCompetency(String competency) { this.competency = competency; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDueDate() { return dueDate; }
    public void setDueDate(String dueDate) { this.dueDate = dueDate; }

    public String getFormat() { return format; }
    public void setFormat(String format) { this.format = format; }

    public String getTrainerName() { return trainerName; }
    public void setTrainerName(String trainerName) { this.trainerName = trainerName; }

    public String getTrainerEmail() { return trainerEmail; }
    public void setTrainerEmail(String trainerEmail) { this.trainerEmail = trainerEmail; }

    public Boolean getIsTrainerAdded() { return isTrainerAdded; }
    public void setIsTrainerAdded(Boolean isTrainerAdded) { this.isTrainerAdded = isTrainerAdded; }

    public List<Question> getQuestions() { return questions; }
    public void setQuestions(List<Question> questions) { this.questions = questions; }

    public Integer getQuestionsCount() { return questions != null ? questions.size() : 0; }
}
