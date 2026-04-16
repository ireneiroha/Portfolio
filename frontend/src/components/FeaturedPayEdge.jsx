import { motion } from 'framer-motion';

const detailCards = [
  {
    title: 'Microservices Architecture',
    text: 'Decomposed payment flows into independently deployable services to improve resilience and release velocity.',
  },
  {
    title: 'Security & Compliance',
    text: 'Implemented OAuth2 / JWT authentication, Keycloak integration, and secure handling for sensitive payment data.',
  },
  {
    title: 'Payment Processing',
    text: 'Designed retry logic, idempotency, and gateway abstraction for robust transaction orchestration.',
  },
  {
    title: 'Business Impact',
    text: 'Improved processing speed, strengthened reconciliation flows, and enabled scalable supply-chain payment operations.',
  },
];

const tech = ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'Kafka', 'Docker', 'JWT', 'OAuth2', 'REST APIs', 'CI/CD'];

export default function FeaturedPayEdge() {
  return (
    <section className="section-shell pt-6">
      <div className="glass-card overflow-hidden px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="lime-pill">Flagship Case Study</span>
            <h2 className="mt-6 text-5xl font-semibold leading-tight text-zinc-100 sm:text-6xl lg:text-7xl">
              PayEdge <span className="text-lime-300">— Supply Chain Payments</span>
            </h2>
            <p className="mt-6 max-w-xl text-xl leading-10 text-zinc-400">
              A scalable fintech platform powering supply-chain payment processing through microservices,
              real-time event streaming, and secure API integrations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[1.8rem] border border-white/8 bg-[#0b1118] p-8">
              <h3 className="eyebrow text-lime-300">The Problem</h3>
              <p className="mt-5 text-lg leading-9 text-zinc-400">
                Supply-chain payment workflows were fragmented across legacy systems, causing delays,
                reconciliation errors, and security gaps that increased operational cost.
              </p>
            </div>
            <div className="rounded-[1.8rem] border border-white/8 bg-[#0b1118] p-8">
              <h3 className="eyebrow text-lime-300">The Solution</h3>
              <p className="mt-5 text-lg leading-9 text-zinc-400">
                Built PayEdge as a payment orchestration layer with services for initiation, validation,
                processing, reconciliation, and audit visibility.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 card-grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {detailCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="equal-card subcard border border-white/8 bg-[#0b1118] p-8"
            >
              <h4 className="text-2xl font-semibold text-zinc-100">{card.title}</h4>
              <p className="mt-4 text-base leading-8 text-zinc-400">{card.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 subcard border border-white/8 bg-[#0b1118] p-5 sm:p-7">
          <h3 className="text-3xl font-semibold text-zinc-100">Technologies Used</h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {tech.map((item) => (
              <span key={item} className="tag">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
