package com.capacityconnect.backend.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String category;
    private String level;
    private String targetCompetency;

    @Column(length = 2000)
    private String description;

    @Column(length = 1000)
    private String prerequisites;

    private String duration;
    private String trainerName;
    private String trainerEmail;
    private Integer learners = 0;
    private Integer maxEnrolled = 30;
    private Integer completionRate = 0;
    private String status = "Active";
    private String statusVariant = "success";
    private String lastUpdated = "Recently";
    private Boolean isTrainerAdded = false;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JsonManagedReference
    private List<CourseModule> modules = new ArrayList<>();

    public Course() {}

    public Course(String title, String category, String level, String targetCompetency, String description, String prerequisites, String duration, String trainerName, String trainerEmail, Integer learners, Integer completionRate, Boolean isTrainerAdded) {
        this.title = title;
        this.category = category;
        this.level = level;
        this.targetCompetency = targetCompetency;
        this.description = description;
        this.prerequisites = prerequisites;
        this.duration = duration;
        this.trainerName = trainerName;
        this.trainerEmail = trainerEmail;
        this.learners = learners;
        this.completionRate = completionRate;
        this.isTrainerAdded = isTrainerAdded;
    }

    public void addModule(CourseModule module) {
        modules.add(module);
        module.setCourse(this);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getLevel() { return level; }
    public void setLevel(String level) { this.level = level; }

    public String getTargetCompetency() { return targetCompetency; }
    public void setTargetCompetency(String targetCompetency) { this.targetCompetency = targetCompetency; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getPrerequisites() { return prerequisites; }
    public void setPrerequisites(String prerequisites) { this.prerequisites = prerequisites; }

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }

    public String getTrainerName() { return trainerName; }
    public void setTrainerName(String trainerName) { this.trainerName = trainerName; }

    public String getTrainerEmail() { return trainerEmail; }
    public void setTrainerEmail(String trainerEmail) { this.trainerEmail = trainerEmail; }

    public Integer getLearners() { return learners; }
    public void setLearners(Integer learners) { this.learners = learners; }

    public Integer getMaxEnrolled() { return maxEnrolled; }
    public void setMaxEnrolled(Integer maxEnrolled) { this.maxEnrolled = maxEnrolled; }

    public Integer getCompletionRate() { return completionRate; }
    public void setCompletionRate(Integer completionRate) { this.completionRate = completionRate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getStatusVariant() { return statusVariant; }
    public void setStatusVariant(String statusVariant) { this.statusVariant = statusVariant; }

    public String getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(String lastUpdated) { this.lastUpdated = lastUpdated; }

    public Boolean getIsTrainerAdded() { return isTrainerAdded; }
    public void setIsTrainerAdded(Boolean isTrainerAdded) { this.isTrainerAdded = isTrainerAdded; }

    public List<CourseModule> getModules() { return modules; }
    public void setModules(List<CourseModule> modules) { this.modules = modules; }

    public Integer getModulesCount() { return modules != null ? modules.size() : 0; }
}
