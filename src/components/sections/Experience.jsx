import React from "react";
import { motion } from "framer-motion";
import { experience } from "@/data/experience";

const ExperienceTimeline = () => {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-20 flex flex-col items-center gap-4 text-center">
        <span className="text-sm font-bold uppercase tracking-widest text-accent">Experience</span>
        <h2 className="text-5xl font-black uppercase tracking-tighter text-dark">Experience</h2>
      </div>

      <div className="flex flex-col gap-0">
        {experience.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.08 }}
            className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] group"
          >
            <div className="py-12 md:pr-12 md:text-right">
              <h3 className="text-3xl font-black uppercase tracking-tighter text-dark transition-colors duration-300 group-hover:text-accent">
                {exp.company}
              </h3>
              <span className="mt-2 inline-block text-sm font-bold uppercase tracking-widest text-secondary-text">
                {exp.duration}
              </span>
            </div>

            <div className="relative flex flex-col items-center">
              <div className="h-full w-px bg-dark/10 group-last:h-12" />
              <div className="absolute top-12 h-4 w-4 rounded-full border-4 border-background bg-dark transition-all duration-300 group-hover:scale-150 group-hover:bg-accent" />
            </div>

            <div className="py-12 md:pl-12">
              <h4 className="mb-5 text-xl font-bold uppercase tracking-tight text-dark">{exp.role}</h4>
              <ul className="space-y-3 text-secondary-text">
                {exp.points.map((point) => (
                  <li key={point} className="leading-7">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceTimeline;
