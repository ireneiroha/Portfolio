export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-20 text-zinc-100">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-amber-400">About</p>
          <h2 className="text-3xl font-semibold md:text-4xl">Engineering with product thinking and execution discipline.</h2>
        </div>
        <div className="space-y-4 text-zinc-300">
          <p>My journey started in accounting and evolved into software engineering, where I found my strength in solving business problems through backend systems, reliable APIs, and scalable architecture.</p>
          <p>I work across Java, Spring Boot, Node.js, PostgreSQL, Docker, and frontend technologies when needed, bringing both engineering depth and practical product awareness.</p>
          <p>I enjoy building systems that do real work, from payment platforms to AI-assisted tools like SafeScan.</p>
        </div>
      </div>
    </section>
  );
}
