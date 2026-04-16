package com.ezinne.portfolio.config;

import com.ezinne.portfolio.entity.Experience;
import com.ezinne.portfolio.entity.Project;
import com.ezinne.portfolio.entity.Skill;
import com.ezinne.portfolio.repository.ExperienceRepository;
import com.ezinne.portfolio.repository.ProjectRepository;
import com.ezinne.portfolio.repository.SkillRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDate;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedData(ProjectRepository projectRepository,
                               SkillRepository skillRepository,
                               ExperienceRepository experienceRepository) {
        return args -> {
            if (projectRepository.count() == 0) {
                projectRepository.saveAll(List.of(
                        new Project(null, "PayEdge", "payedge", "Enterprise fintech platform for supply chain payments with Spring Boot microservices, secure payments, and scalable architecture.",
                                "PayEdge streamlines B2B payments across supply chains with robust backend systems, payment integrations, API security, and enterprise-grade scalability.",
                                List.of("Java", "Spring Boot", "Microservices", "PostgreSQL", "Swagger", "OAuth2", "REST APIs"), "Backend", true,
                                null, null),
                        new Project(null, "SafeScan", "safescan", "OCR and AI-powered ingredient scanner for safety analysis.",
                                "SafeScan helps users scan ingredient labels, extract text, and classify ingredients by risk level.",
                                List.of("Node.js", "Express", "PostgreSQL", "OCR", "AI"), "AI", false,
                                null, null),
                        new Project(null, "Smart AI – Fundi Matcher Chatbot", "smart-ai-fundi-matcher", "AI-powered service matching using LLMs to connect users with skilled professionals.",
                                "AI-powered service matching using LLMs to connect users with skilled professionals through natural language processing.\\n\\n• Natural language input processing\\n• Structured data extraction from conversations\\n• Intelligent dataset matching algorithms\\n• FastAPI backend with real-time responses",
                                List.of("Python", "FastAPI", "Pandas", "OpenRouter"), "AI", false,
                                null, null),
                        new Project(null, "AI-Powered Resume & Job Matching System", "ai-resume-job-matcher", "Semantic resume-job matching system using advanced NLP techniques.",
                                "Semantic resume-job matching using NLP and AI for context-aware recommendations.\\n\\n• Semantic similarity analysis between resumes and job descriptions\\n• Context-aware matching with skill extraction\\n• Advanced ranking and scoring system\\n• Multi-factor matching algorithm",
                                List.of("Python", "NLP", "AI APIs"), "AI", false,
                                null, null)
                ));
            }

            if (skillRepository.count() == 0) {
                skillRepository.saveAll(List.of(
                        new Skill(null, "Java", "Backend"),
                        new Skill(null, "Spring Boot", "Backend"),
                        new Skill(null, "Node.js", "Backend"),
                        new Skill(null, "React", "Frontend"),
                        new Skill(null, "PostgreSQL", "Database"),
                        new Skill(null, "Docker", "DevOps"),
                        new Skill(null, "JWT", "Security")
                ));
            }

            if (experienceRepository.count() == 0) {
                experienceRepository.saveAll(List.of(
                        new Experience(null, "Tripod Legacy Limited", "Software Engineer",
                                "Worked on PayEdge and payment-focused backend engineering.",
                                LocalDate.of(2024, 6, 1), LocalDate.of(2026, 4, 1), "Delta State, Nigeria"),
                        new Experience(null, "FlexiSaf", "Java Software Engineer Intern",
                                "Built REST APIs and worked on scalable service development.",
                                LocalDate.of(2023, 5, 1), LocalDate.of(2023, 11, 1), "Abuja, Nigeria")
                ));
            }
        };
    }
}
