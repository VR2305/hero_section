import React from "react";
import { projects } from "@/data/projects";
import StackedCard from "@/components/ui/StackedCard";

const ProjectCategories = () => {
  return (
    <section id="projects-preview" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="mb-16 flex flex-col gap-4">
        <span className="text-accent font-bold uppercase tracking-widest text-sm">Featured Projects</span>
        <h2 className="text-5xl font-black text-dark tracking-tighter uppercase">Selected Work</h2>
        <p className="max-w-3xl text-lg leading-8 text-secondary-text">
          A preview of projects where I combine design thinking with frontend engineering to build
          functional and visually engaging applications.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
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
  );
};

export default ProjectCategories;
