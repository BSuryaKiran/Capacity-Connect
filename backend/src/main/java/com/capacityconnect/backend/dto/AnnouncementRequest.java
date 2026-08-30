package com.capacityconnect.backend.dto;

public class AnnouncementRequest {
    private String title;
    private String content;
    private String priority;
    private String author;

    public AnnouncementRequest() {}

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
}
