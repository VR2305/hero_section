import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-dark">
        <Navbar />
        <div className="mx-auto max-w-4xl px-6 pb-24 pt-32">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">Project</p>
          <h1 className="mt-4 text-4xl font-black uppercase tracking-tighter">Project Not Found</h1>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-dark">
      <Navbar />

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
        <Link to="/projects" className="mb-10 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent transition-all hover:gap-3">
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-sm font-bold uppercase tracking-widest text-accent">{project.category}</span>
              <h1 className="text-5xl font-black uppercase tracking-tighter md:text-6xl">{project.title}</h1>
              <p className="max-w-3xl text-lg leading-8 text-secondary-text">{project.summary}</p>
            </div>

            <img src={project.images[0]} alt={project.title} className="w-full rounded-[2rem] border border-black/10 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.08)]" />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <article className="rounded-[1.75rem] border border-black/10 bg-white p-8 shadow-[0_14px_40px_rgba(0,0,0,0.05)]">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">Overview</p>
                <p className="mt-4 text-base leading-8 text-secondary-text">{project.content.overview}</p>
              </article>
              <article className="rounded-[1.75rem] border border-black/10 bg-white p-8 shadow-[0_14px_40px_rgba(0,0,0,0.05)]">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">Problem</p>
                <p className="mt-4 text-base leading-8 text-secondary-text">{project.content.problem}</p>
              </article>
              <article className="rounded-[1.75rem] border border-black/10 bg-white p-8 shadow-[0_14px_40px_rgba(0,0,0,0.05)]">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">Solution</p>
                <p className="mt-4 text-base leading-8 text-secondary-text">{project.content.solution}</p>
              </article>
              <article className="rounded-[1.75rem] border border-black/10 bg-white p-8 shadow-[0_14px_40px_rgba(0,0,0,0.05)]">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">Challenges</p>
                <p className="mt-4 text-base leading-8 text-secondary-text">{project.content.challenges}</p>
              </article>
            </div>
          </div>

          <aside className="space-y-8">
            <article className="rounded-[1.75rem] border border-black/10 bg-white p-8 shadow-[0_14px_40px_rgba(0,0,0,0.05)]">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Features</p>
              <ul className="mt-4 space-y-3 text-base leading-7 text-secondary-text">
                {project.content.features.map((feature) => (
                  <li key={feature} className="rounded-2xl bg-black/[0.03] px-4 py-3">
                    {feature}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[1.75rem] border border-black/10 bg-white p-8 shadow-[0_14px_40px_rgba(0,0,0,0.05)]">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Tech Stack</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {(project.content.techStack || project.tech).map((item) => (
                  <span key={item} className="rounded-full border border-black/10 bg-background px-4 py-2 text-xs font-bold uppercase tracking-widest text-dark">
                    {item}
                  </span>
                ))}
              </div>
            </article>

            <article className="rounded-[1.75rem] border border-black/10 bg-white p-8 shadow-[0_14px_40px_rgba(0,0,0,0.05)]">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Learnings</p>
              <p className="mt-4 text-base leading-8 text-secondary-text">{project.content.learnings}</p>
            </article>

            <div className="space-y-5">
              {project.images.slice(1).map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${project.title} preview ${index + 2}`}
                  className="w-full rounded-[1.75rem] border border-black/10 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.05)]"
                />
              ))}
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
