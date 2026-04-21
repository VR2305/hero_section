import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import StackedCard from "@/components/ui/StackedCard";

const Projects = () => {
  return (
    <div className="min-h-screen bg-background pt-24 text-dark">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-12">
        <div className="max-w-4xl space-y-5">
          <span className="text-sm font-bold uppercase tracking-widest text-accent">Projects</span>
          <h1 className="text-5xl font-black uppercase tracking-tighter md:text-6xl">Projects</h1>
          <p className="text-lg leading-8 text-secondary-text">
            {profile.intro}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <StackedCard
              key={project.slug}
              slug={project.slug}
              title={project.title}
              category={project.category}
              description={project.summary}
              image={project.images[0]}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
