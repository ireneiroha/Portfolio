package com.ezinne.portfolio.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "experiences")
public class Experience {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String company;
    private String role;
    @Column(nullable = false, columnDefinition = "TEXT")
    private String summary;
    private LocalDate startDate;
    private LocalDate endDate;
    private String location;

    public Experience() {}
    public Experience(Long id, String company, String role, String summary, LocalDate startDate, LocalDate endDate, String location) {
        this.id = id; this.company = company; this.role = role; this.summary = summary; this.startDate = startDate; this.endDate = endDate; this.location = location;
    }
    public Long getId() { return id; }
    public String getCompany() { return company; }
    public String getRole() { return role; }
    public String getSummary() { return summary; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getEndDate() { return endDate; }
    public String getLocation() { return location; }
    public void setId(Long id) { this.id = id; }
    public void setCompany(String company) { this.company = company; }
    public void setRole(String role) { this.role = role; }
    public void setSummary(String summary) { this.summary = summary; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    public void setLocation(String location) { this.location = location; }
}
