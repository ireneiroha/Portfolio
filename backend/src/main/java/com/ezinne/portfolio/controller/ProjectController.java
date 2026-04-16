package com.ezinne.portfolio.controller;

import com.ezinne.portfolio.entity.Project;
import com.ezinne.portfolio.service.ProjectService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @GetMapping
    public List<Project> getProjects() {
        return projectService.getAllProjects();
    }

    @GetMapping("/{slug}")
    public Project getProject(@PathVariable String slug) {
        return projectService.getProjectBySlug(slug);
    }
}
