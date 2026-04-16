import { useEffect, useState } from 'react';
import api from '../api/client';

const fallback = [
  {
    role: 'Software Engineer',
    company: 'Tripod Legacy Limited',
    period: '2024 – 2026',
    summary: 'Contributed to PayEdge, a supply chain payment solution focused on faster transactions, API integrations, and scalable financial flows.',
  },
  {
    role: 'Java Software Engineer Intern',
    company: 'FlexiSaf',
    period: '2023',
    summary: 'Built and maintained REST APIs with Spring Boot and supported scalable backend service delivery.',
  },
  {
    role: 'AI Software Engineer',
    company: 'Treaty Project / Superannotate',
    period: '2022 – 2023',
    summary: 'Evaluated AI outputs, improved response quality, and contributed to structured model feedback workflows.',
  },
];

export default function ExperienceTimeline() {
  const [items, setItems] = useState(fallback);

  useEffect(() => {
    api.get('/experience').then((res) => {
      if (Array.isArray(res.data) && res.data.length) {
        const mapped = res.data.map((item) => ({
          role: item.role,
          company: item.company,
          period: `${String(item.startDate || '').slice(0, 4)} – ${String(item.endDate || '').slice(0, 4)}`,
          summary: item.summary,
        }));
        setItems(mapped);
      }
    }).catch(() => {});
  }, []);

  return (
    <section id="experience" className="section-shell">
      <p className="eyebrow">Experience</p>
      <h2 className="section-title mt-4">Selected work experience</h2>
      <div className="mt-10 space-y-4">
        {items.map((item) => (
          <article key={`${item.company}-${item.role}`} className="glass-card p-8 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
            <div className="max-w-4xl">
              <h3 className="text-3xl font-semibold text-zinc-100">{item.role}</h3>
              <p className="mt-2 text-2xl text-amber-300">{item.company}</p>
              <p className="mt-6 text-xl leading-9 text-zinc-300">{item.summary}</p>
            </div>
            <p className="text-2xl text-zinc-400">{item.period}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
