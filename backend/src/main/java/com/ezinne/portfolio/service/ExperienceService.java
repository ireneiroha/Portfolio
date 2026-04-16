package com.ezinne.portfolio.service;

import com.ezinne.portfolio.entity.Experience;
import com.ezinne.portfolio.repository.ExperienceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExperienceService {
    private final ExperienceRepository experienceRepository;

    public ExperienceService(ExperienceRepository experienceRepository) {
        this.experienceRepository = experienceRepository;
    }

    public List<Experience> getAllExperience() {
        return experienceRepository.findAll();
    }
}
