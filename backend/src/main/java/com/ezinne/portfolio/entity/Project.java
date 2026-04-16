package com.ezinne.portfolio.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "projects")
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    @Column(unique = true, nullable = false)
    private String slug;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String summary;
    @Column(columnDefinition = "TEXT")
    private String description;
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "project_tech_stack", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "tech")
    private List<String> techStack;
    private String category;
    private boolean featured;
    private String githubUrl;
    private String liveUrl;

    public Project() {}

    public Project(Long id, String title, String slug, String summary, String description, List<String> techStack, String category, boolean featured, String githubUrl, String liveUrl) {
        this.id = id; this.title = title; this.slug = slug; this.summary = summary; this.description = description; this.techStack = techStack; this.category = category; this.featured = featured; this.githubUrl = githubUrl; this.liveUrl = liveUrl;
    }
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getSlug() { return slug; }
    public String getSummary() { return summary; }
    public String getDescription() { return description; }
    public List<String> getTechStack() { return techStack; }
    public String getCategory() { return category; }
    public boolean isFeatured() { return featured; }
    public String getGithubUrl() { return githubUrl; }
    public String getLiveUrl() { return liveUrl; }
    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setSlug(String slug) { this.slug = slug; }
    public void setSummary(String summary) { this.summary = summary; }
    public void setDescription(String description) { this.description = description; }
    public void setTechStack(List<String> techStack) { this.techStack = techStack; }
    public void setCategory(String category) { this.category = category; }
    public void setFeatured(boolean featured) { this.featured = featured; }
    public void setGithubUrl(String githubUrl) { this.githubUrl = githubUrl; }
    public void setLiveUrl(String liveUrl) { this.liveUrl = liveUrl; }
}
