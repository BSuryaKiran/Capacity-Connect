package com.capacityconnect.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "training_sessions")
public class TrainingSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String date;
    private String time;
    private String mode;
    private String location;
    private Integer participants = 0;
    private Integer maxParticipants = 30;
    private String status = "Confirmed";
    private String statusVariant = "success";
    private String trainerName;
    private String trainerEmail;

    @Column(length = 1000)
    private String agenda;

    private Boolean isTrainerAdded = false;

    public TrainingSession() {}

    public TrainingSession(String title, String date, String time, String mode, String location, Integer maxParticipants, String trainerName, String trainerEmail, String agenda, Boolean isTrainerAdded) {
        this.title = title;
        this.date = date;
        this.time = time;
        this.mode = mode;
        this.location = location;
        this.maxParticipants = maxParticipants;
        this.trainerName = trainerName;
        this.trainerEmail = trainerEmail;
        this.agenda = agenda;
        this.isTrainerAdded = isTrainerAdded;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public String getMode() { return mode; }
    public void setMode(String mode) { this.mode = mode; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Integer getParticipants() { return participants; }
    public void setParticipants(Integer participants) { this.participants = participants; }

    public Integer getMaxParticipants() { return maxParticipants; }
    public void setMaxParticipants(Integer maxParticipants) { this.maxParticipants = maxParticipants; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getStatusVariant() { return statusVariant; }
    public void setStatusVariant(String statusVariant) { this.statusVariant = statusVariant; }

    public String getTrainerName() { return trainerName; }
    public void setTrainerName(String trainerName) { this.trainerName = trainerName; }

    public String getTrainerEmail() { return trainerEmail; }
    public void setTrainerEmail(String trainerEmail) { this.trainerEmail = trainerEmail; }

    public String getAgenda() { return agenda; }
    public void setAgenda(String agenda) { this.agenda = agenda; }

    public Boolean getIsTrainerAdded() { return isTrainerAdded; }
    public void setIsTrainerAdded(Boolean isTrainerAdded) { this.isTrainerAdded = isTrainerAdded; }
}
