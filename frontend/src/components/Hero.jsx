import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  console.log('⭐ Hero.jsx rendering');
  return (
    <section id="hero" className="section-shell pt-12 sm:pt-16 lg:pt-20">
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <p className="eyebrow mb-6 text-lime-300">Senior Software Engineer</p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[0.95] tracking-tight text-zinc-100 sm:text-6xl md:text-7xl lg:text-[5.6rem]">
            Ezinne Iroha <br /> Kalu
          </h1>
          <div className="mt-7 flex items-center gap-3 text-3xl font-semibold text-lime-300 sm:text-4xl">
            <MapPin className="h-6 w-6 sm:h-7 sm:w-7" />
            Lagos, Nigeria
          </div>
          <h2 className="mt-8 max-w-3xl text-3xl font-semibold leading-tight text-zinc-100 sm:text-4xl lg:text-5xl">
            Scalable backend systems, microservices, and fintech-grade product delivery.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-9 text-zinc-400 sm:text-xl">
            Building reliable payment platforms, enterprise APIs, and AI-powered tools with Java Spring Boot,
            event-driven architecture, and clean product-focused execution.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a className="primary-button" href="https://github.com" target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
            <a className="secondary-button" href="https://linkedin.com/in/ezinne-kalu-a2731778" target="_blank" rel="noreferrer">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a className="secondary-button" href="mailto:ireneiroha@gmail.com">
              <Mail size={18} /> Email
            </a>
            <a className="secondary-button" href="#projects">
              <ArrowRight size={18} /> View Projects
            </a>
          </div>
        </div>

        <div>
          <div className="glass-card relative overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="absolute inset-x-12 top-0 h-40 rounded-full bg-lime-400/10 blur-[110px]" />
            <div className="relative min-h-[360px] rounded-[2.25rem] border border-lime-400/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-8 sm:min-h-[420px]">
              <div className="absolute right-6 top-6 rounded-full border border-lime-400/25 bg-lime-400/10 px-4 py-1 text-sm uppercase tracking-[0.24em] text-lime-300">
                EIK
              </div>
              <div className="absolute inset-x-8 bottom-8 top-16 rounded-[2rem] border border-amber-300/10 bg-gradient-to-br from-[#151a23] via-[#10151d] to-[#0a0e14] shadow-[0_20px_60px_rgba(0,0,0,0.35)]" />
              <div className="absolute left-1/2 top-1/2 flex h-48 w-48 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] bg-gradient-to-br from-lime-400 via-emerald-400 to-teal-400 text-[4.5rem] font-black tracking-tight text-zinc-950 shadow-[0_30px_100px_rgba(184,255,45,0.24)] sm:h-56 sm:w-56 sm:text-[5.3rem]">
                EIK
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
