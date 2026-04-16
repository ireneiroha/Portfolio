const groups = [
  { title: 'Backend', items: ['Java', 'Spring Boot', 'Node.js', 'Microservices', 'REST APIs'] },
  { title: 'Frontend', items: ['React', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'] },
  { title: 'Data & Messaging', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Kafka', 'RabbitMQ'] },
  { title: 'Security & DevOps', items: ['JWT', 'OAuth2', 'Keycloak', 'Docker', 'CI/CD', 'Git'] },
];

export default function TechStack() {
  return (
    <section id="stack" className="section-shell">
      <div className="mb-12">
        <p className="eyebrow">Technical Stack</p>
        <h2 className="section-title mt-4">Tools I use to ship software</h2>
      </div>
      <div className="card-grid gap-6 md:grid-cols-2">
        {groups.map((group) => (
          <article key={group.title} className="glass-card equal-card p-8">
            <h3 className="text-3xl font-semibold text-zinc-100">{group.title}</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {group.items.map((item) => (
                <span key={item} className="tag">{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
