package com.capacityconnect.backend.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonBackReference;
import java.util.List;

@Entity
@Table(name = "questions")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 1000)
    private String question;

    private String type; // single or multiple

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "question_options", joinColumns = @JoinColumn(name = "question_id"))
    @Column(name = "option_text", length = 500)
    private List<String> options;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "question_correct_indices", joinColumns = @JoinColumn(name = "question_id"))
    @Column(name = "correct_index")
    private List<Integer> correctIndices;

    @Column(length = 1000)
    private String explanation;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assessment_id")
    @JsonBackReference
    private Assessment assessment;

    public Question() {}

    public Question(String question, String type, List<String> options, List<Integer> correctIndices, String explanation) {
        this.question = question;
        this.type = type;
        this.options = options;
        this.correctIndices = correctIndices;
        this.explanation = explanation;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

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

    public Assessment getAssessment() { return assessment; }
    public void setAssessment(Assessment assessment) { this.assessment = assessment; }
}
