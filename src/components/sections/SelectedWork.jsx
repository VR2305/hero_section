import React from "react";
import { projects } from "@/data/projects";
import StackedCard from "@/components/ui/StackedCard";

const ProjectCategories = () => {
  return (
    <section id="projects-preview" className="bg-[#121212] py-32 px-6">
      <div className="mx-auto max-w-[1460px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <StackedCard
              key={project.slug}
              slug={project.slug}
              title={project.title}
              variant={project.variant}
              images={project.images}
            />
          ))}
        </div>
      </div>
    </section>
  );
};


export default ProjectCategories;
