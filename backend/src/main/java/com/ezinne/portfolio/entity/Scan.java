package com.ezinne.portfolio.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "scans")
public class Scan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String rawText;
    private String overallRisk;
    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() { this.createdAt = LocalDateTime.now(); }

    public Scan() {}
    public Scan(Long id, String rawText, String overallRisk) { this.id = id; this.rawText = rawText; this.overallRisk = overallRisk; }
    public Long getId() { return id; }
    public String getRawText() { return rawText; }
    public String getOverallRisk() { return overallRisk; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setId(Long id) { this.id = id; }
    public void setRawText(String rawText) { this.rawText = rawText; }
    public void setOverallRisk(String overallRisk) { this.overallRisk = overallRisk; }
}
