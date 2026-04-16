import { useEffect, useMemo, useState } from 'react';
import api from '../api/client';
import ProjectCard from './ProjectCard';

const fallback = [
  {
    id: 'payedge',
    slug: 'payedge',
    title: 'PayEdge',
    highlight: 'Supply Chain Payments',
    summary: 'Enterprise fintech platform focused on supply chain payments, microservices, and secure processing flows.',
    description: 'Enterprise fintech platform focused on supply chain payments, microservices, and secure processing flows.',
    techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka'],
    category: 'Backend',
    featured: true,
  },
  {
    id: 'safescan',
    slug: 'safescan',
    title: 'SafeScan',
    highlight: 'AI-Powered Ingredient Scanner',
    summary: 'OCR-based ingredient analysis product that extracts label text and classifies ingredients by risk level.',
    description: 'OCR-based ingredient analysis product that extracts label text and classifies ingredients by risk level.',
    techStack: ['Node.js', 'Express', 'PostgreSQL', 'OCR API', 'AI'],
    category: 'AI',
    featured: false,
  },
  {
    id: 'smart-ai-fundi-matcher',
    slug: 'smart-ai-fundi-matcher',
    title: 'Smart AI – Fundi Matcher Chatbot',
    highlight: 'Fundi Matcher Chatbot',
    summary: 'AI-powered service matching using LLMs to connect users with skilled professionals.',
    description: 'AI-powered service matching using LLMs to connect users with skilled professionals through natural language processing.\\n\\n• Natural language input processing\\n• Structured data extraction from conversations\\n• Intelligent dataset matching algorithms\\n• FastAPI backend with real-time responses',
    techStack: ['Python', 'FastAPI', 'Pandas', 'OpenRouter'],
    category: 'AI',
    featured: false,
  },
  {
    id: 'ai-resume-job-matcher',
    slug: 'ai-resume-job-matcher',
    title: 'AI-Powered Resume & Job Matching System',
    highlight: 'AI-Powered Resume & Job Matching',
    summary: 'Semantic resume-job matching system using advanced NLP techniques.',
    description: 'Semantic resume-job matching using NLP and AI for context-aware recommendations.\\n\\n• Semantic similarity analysis between resumes and job descriptions\\n• Context-aware matching with skill extraction\\n• Advanced ranking and scoring system\\n• Multi-factor matching algorithm',
    techStack: ['Python', 'NLP', 'AI APIs'],
    category: 'AI',
    featured: false,
  },
  {
    id: 'auth-microservice',
    slug: 'auth-microservice',
    title: 'Auth Microservice',
    highlight: 'Enterprise Authentication',
    summary: 'Centralized authentication service with JWT, OAuth2, and Keycloak integration for secure access control.',
    techStack: ['Java', 'Spring Boot', 'Keycloak', 'JWT', 'OAuth2'],
    category: 'Backend',
    featured: false,
  },
  {
    id: 'api-gateway',
    slug: 'api-gateway',
    title: 'API Gateway',
    highlight: 'Intelligent Routing Layer',
    summary: 'Custom API gateway with rate limiting, request transformation, and service discovery for distributed systems.',
    techStack: ['Node.js', 'Express', 'Redis', 'Gateway'],
    category: 'Backend',
    featured: false,
  },
];

const filters = ['All', 'Backend', 'Frontend', 'AI', 'Fullstack'];

export default function ProjectsSection() {
  const [projects, setProjects] = useState(fallback);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    api.get('/projects')
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length) {
highlight: p.title === 'PayEdge' ? 'Supply Chain Payments' : 
                      p.title === 'SafeScan' ? 'AI-Powered Ingredient Scanner' :
                      p.title === 'Smart AI – Fundi Matcher Chatbot' ? 'Fundi Matcher Chatbot' :
                      p.title === 'AI-Powered Resume & Job Matching System' ? 'AI-Powered Resume & Job Matching System' : ''
          merged.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
          setProjects(merged);
        }
      })
      .catch(() => {});
  }, []);

  const visible = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => {
      const source = [project.category, ...(project.techStack || [])].join(' ').toLowerCase();
      return source.includes(activeFilter.toLowerCase());
    });
  }, [projects, activeFilter]);

  return (
    <section id="projects" className="section-shell">
      <div className="mb-10">
        <p className="eyebrow">More Projects</p>
        <h2 className="section-title mt-4">Engineering work across backend, AI, and product systems</h2>
        <p className="section-subtitle mt-4">A curated set of projects spanning fintech systems, AI integration, and platform tooling.</p>
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={activeFilter === filter ? 'primary-button !px-5 !py-2.5 !text-base' : 'ghost-pill'}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="card-grid gap-6 lg:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.id || project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
