import { Link, useParams } from 'react-router-dom';

const details = {
  payedge: {
    title: 'PayEdge',
    subtitle: 'Supply Chain Payments',
    content: 'PayEdge is a fintech-oriented supply-chain payment platform designed to improve transaction speed, trust, and reconciliation across enterprise flows.',
  },
  safescan: {
    title: 'SafeScan',
    subtitle: 'AI Ingredient Scanner',
    content: 'SafeScan uses OCR and AI-assisted analysis to classify product ingredients and present risk insights in a human-friendly format.',
  },
  'auth-microservice': {
    title: 'Auth Microservice',
    subtitle: 'Enterprise Authentication',
    content: 'Centralized authentication service with JWT, OAuth2, and Keycloak support for enterprise-grade access control.',
  },
  'api-gateway': {
    title: 'API Gateway',
    subtitle: 'Routing & Control Layer',
    content: 'Custom gateway service supporting rate limiting, request transformations, and resilient routing across internal services.',
  },
};

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = details[slug];

  if (!project) {
    return (
      <main className="section-shell text-zinc-100">
        <p>Project not found.</p>
        <Link to="/" className="mt-4 inline-block text-lime-300">Go back</Link>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="section-shell">
        <div className="glass-card p-8 sm:p-10 lg:p-14">
          <p className="eyebrow">Project Detail</p>
          <h1 className="mt-4 text-5xl font-semibold text-zinc-100 sm:text-6xl">{project.title}</h1>
          <p className="mt-3 text-2xl text-lime-300">{project.subtitle}</p>
          <p className="mt-8 max-w-4xl text-xl leading-10 text-zinc-400">{project.content}</p>
          <Link to="/" className="primary-button mt-10">Back to portfolio</Link>
        </div>
      </section>
    </main>
  );
}
