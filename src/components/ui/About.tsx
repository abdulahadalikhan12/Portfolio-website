'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="relative z-30 w-full bg-[#0a0a0a] py-32 md:py-48 px-6 md:px-12 lg:px-24 rounded-t-[3rem] -mt-10 border-t border-neutral-800 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-12 md:gap-24">
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-8 text-white tracking-tighter">About Me</h2>
          <p className="text-xl md:text-3xl text-zinc-300 font-light leading-snug">
            Final-year AI student at GIKI who builds things that ship: LLM agents, RAG systems and the backends around them.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1"
        >
          <p className="text-lg md:text-xl text-zinc-400 font-light leading-relaxed">
            Two internships so far: agents that automate accounts payable at Orblogic, and backend work on a synthetic-data platform at Adept Tech. Before any of that I started a design studio at 16 that paid for my degree. I graduate in May 2027 and I'm open to remote projects with small teams.
          </p>
        </motion.div>
        
      </div>
    </section>
  )
}
