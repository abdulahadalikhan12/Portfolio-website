'use client'

import { motion } from 'framer-motion'

const roles = [
  {
    title: 'AI Intern',
    org: 'Orblogic',
    meta: 'Remote · Dec 2025 – Apr 2026',
    bullets: [
      'Built LLM agents with LangChain and LangGraph that automate invoice handling in accounts payable; the team reported about 70% less manual processing',
      'Integrated Stripe Connect (OAuth) for automated payments and built FastAPI services around the agents',
      'Worked on expense forecasting and on connecting Athena Health FHIR APIs to a medical call bot',
    ],
  },
  {
    title: 'Full Stack Intern, AI',
    org: 'Adept Tech Solutions',
    meta: 'Islamabad · Jun – Jul 2026',
    bullets: [
      'Built data pipelines for Ascend, a privacy-preserving synthetic-data platform (FastAPI, PostgreSQL, SQLAlchemy, Alembic)',
      'Built Prompt Manager microservices with an OpenRouter LLM gateway, React, nginx, Docker and GitHub Actions',
      'Built an LLM terminal assistant for the dev team',
    ],
  },
  {
    title: 'Founder',
    org: 'Creative Dezines',
    meta: 'Remote · Mar 2021 – Present',
    bullets: [
      'Left a 2D-animator job to start my own animation and design studio at 16',
      'Grew it to $90,000+ in revenue with clients worldwide, which paid for my degree',
      'Run scoping, pricing, negotiation and delivery, coordinating up to 4 freelancers',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative z-30 w-full bg-[#0a0a0a] py-32 px-6 md:px-12 lg:px-24 border-t border-neutral-900">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black mb-16 text-white tracking-tighter"
        >
          Experience
        </motion.h2>

        <div className="relative border-l border-neutral-800 ml-4 md:ml-0 space-y-16">
          {roles.map((role, index) => (
            <motion.div
              key={role.org}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="pl-8 md:pl-12 relative"
            >
              {/* Timeline Dot */}
              <div className="absolute w-4 h-4 bg-[#ffa500] rounded-full -left-[9px] top-2 shadow-[0_0_15px_#ffa500]" />

              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">{role.title}</h3>
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-6">
                <h4 className="text-xl text-[#ffa500] font-medium">{role.org}</h4>
                <span className="hidden md:inline text-neutral-600">•</span>
                <span className="text-sm font-mono text-zinc-500 uppercase tracking-wider">{role.meta}</span>
              </div>

              <ul className="space-y-4 text-lg text-zinc-400 font-light">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-3 w-1.5 h-1.5 bg-neutral-600 rounded-full shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
