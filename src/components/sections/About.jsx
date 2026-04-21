import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-dark px-6 py-24 text-white">
      <div className="absolute right-0 top-0 h-full w-1/2 translate-x-20 -skew-x-12 bg-accent/5" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 md:flex-row md:items-center">
        <div className="w-full md:w-5/12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5"
          >
            <img
              src="/hero/designer.png"
              alt="Vignesh Raj R"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        <div className="flex w-full flex-col gap-8 md:w-7/12">
          <span className="text-sm font-bold uppercase tracking-[0.4em] text-accent">About Me</span>
          <h2 className="text-5xl font-black uppercase tracking-tighter leading-[0.9] md:text-6xl">
            About Me
          </h2>

          <div className="space-y-6 text-lg font-medium leading-8 text-gray-300">
            <p>
              I&apos;m a UI Engineer with a strong foundation in visual design and frontend
              development. With a background in Computer Science and hands-on experience in UI/UX
              and digital design, I focus on building interfaces that are both visually compelling
              and functionally efficient.
            </p>
            <p>
              I specialize in translating design concepts into responsive, scalable web
              applications using modern frontend technologies. My approach combines clean design
              principles with structured development practices to deliver high-quality user
              experiences.
            </p>
            <p>
              I&apos;m particularly interested in working on SaaS products, dashboards, and
              user-focused digital platforms where design and performance both matter.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {["SaaS Products", "Dashboards", "Responsive UI", "Design-to-Code"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-gray-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
