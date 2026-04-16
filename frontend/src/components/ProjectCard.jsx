import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProjectCard({ project }) {
  const stack = project.techStack || project.tags || [];
  return (
    <article className="glass-card equal-card p-7 transition hover:-translate-y-1 hover:border-lime-400/25">
      {project.featured && <span className="lime-pill mb-5">Featured</span>}
      <h3 className="text-3xl font-semibold text-zinc-100">{project.title}</h3>
      {project.highlight && <p className="mt-2 text-xl font-medium text-lime-300">{project.highlight}</p>}
      <p className="mt-5 text-lg leading-8 text-zinc-400">{project.summary || project.description}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {stack.map((item) => (
          <span key={item} className="tag">{item}</span>
        ))}
      </div>
      <Link to={`/projects/${project.slug}`} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-amber-300 transition hover:text-lime-300">
        View details <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}
