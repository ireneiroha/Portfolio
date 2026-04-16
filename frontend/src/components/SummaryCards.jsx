import { Blocks, Bot, BriefcaseBusiness, CreditCard, Rocket, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const cards = [
  {
    icon: BriefcaseBusiness,
    title: 'Backend Engineering',
    desc: 'Java, Spring Boot, Node.js — building robust, high-performance APIs and services.',
  },
  {
    icon: CreditCard,
    title: 'Fintech Systems',
    desc: 'Payment platforms, supply chain finance, and secure transaction orchestration.',
  },
  {
    icon: Blocks,
    title: 'Microservices & APIs',
    desc: 'Event-driven systems with Kafka, RabbitMQ, clean service boundaries, and REST.',
  },
  {
    icon: Bot,
    title: 'AI Integration',
    desc: 'OCR pipelines, risk classification, and intelligent data workflows for real products.',
  },
  {
    icon: Users,
    title: 'Leadership',
    desc: 'Agile collaboration, mentoring engineers, and driving cross-functional delivery.',
  },
  {
    icon: Rocket,
    title: 'Resume & Contact',
    desc: 'Open to senior engineering roles, consulting work, and technical partnerships.',
  },
];

export default function SummaryCards() {
  return (
    <section id="about" className="section-shell">
      <div className="mb-12 text-center">
        <h2 className="section-title">Core Expertise</h2>
        <p className="section-subtitle mt-4">Production-grade software engineering for enterprise and fintech</p>
      </div>
      <div className="card-grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="glass-card equal-card group p-8 sm:p-10"
            >
              <div className="flex-shrink-0 mb-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/5 text-lime-300 transition group-hover:bg-lime-400/10 group-hover:text-lime-200">
                <Icon className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-semibold leading-tight text-zinc-100">{card.title}</h3>
              <p className="mt-5 text-lg leading-9 text-zinc-400">{card.desc}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
