package com.capacityconnect.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "library_resources")
public class LibraryResource {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    private String type; // Recorded Lecture, Presentation, Study Material
    private String format;
    private String course;
    private String trainerName;
    private String uploadedAt;
    private String url;

    @Column(length = 1500)
    private String description;

    public LibraryResource() {}

    public LibraryResource(String title, String type, String format, String course, String trainerName, String uploadedAt, String url, String description) {
        this.title = title;
        this.type = type;
        this.format = format;
        this.course = course;
        this.trainerName = trainerName;
        this.uploadedAt = uploadedAt;
        this.url = url;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getFormat() { return format; }
    public void setFormat(String format) { this.format = format; }

    public String getCourse() { return course; }
    public void setCourse(String course) { this.course = course; }

    public String getTrainerName() { return trainerName; }
    public void setTrainerName(String trainerName) { this.trainerName = trainerName; }

    public String getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(String uploadedAt) { this.uploadedAt = uploadedAt; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
