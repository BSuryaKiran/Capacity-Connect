package com.capacityconnect.backend.dto;

import java.util.List;

public class CourseRequest {
    private String title;
    private String category;
    private String level;
    private String targetCompetency;
    private String description;
    private String prerequisites;
    private String duration;
    private Integer maxEnrolled;
    private List<ModuleDTO> modules;

    public static class ModuleDTO {
        private String title;
        private String duration;
        private String topics;

        public ModuleDTO() {}

        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }

        public String getDuration() { return duration; }
        public void setDuration(String duration) { this.duration = duration; }

        public String getTopics() { return topics; }
        public void setTopics(String topics) { this.topics = topics; }
    }

    public CourseRequest() {}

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

    public Integer getMaxEnrolled() { return maxEnrolled; }
    public void setMaxEnrolled(Integer maxEnrolled) { this.maxEnrolled = maxEnrolled; }

    public List<ModuleDTO> getModules() { return modules; }
    public void setModules(List<ModuleDTO> modules) { this.modules = modules; }
}
