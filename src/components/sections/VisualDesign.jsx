import React from "react";
import { Button } from "@/components/ui/button";

const designHighlights = ["Social media creatives", "Branding elements", "UI concepts"];

const DesignWork = () => {
  return (
    <section id="design-work" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid grid-cols-1 gap-10 rounded-[2rem] border border-black/8 bg-white/80 p-8 shadow-[0_20px_45px_rgba(0,0,0,0.06)] md:grid-cols-[1.1fr_0.9fr] md:p-12">
        <div className="space-y-6">
          <span className="text-sm font-bold uppercase tracking-widest text-accent">Visual Design Work</span>
          <h2 className="text-5xl font-black uppercase tracking-tighter text-dark">Visual Design Work</h2>
          <p className="max-w-2xl text-lg leading-8 text-secondary-text">
            A collection of visual design projects including social media creatives, branding
            elements, and UI concepts. These works reflect my ability to create visually engaging
            designs aligned with business and user needs.
          </p>
          <Button asChild size="lg" className="rounded-full px-8 font-semibold">
            <a href="https://www.behance.net/vickyravi" target="_blank" rel="noreferrer">
              View Full Portfolio on Behance
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-1">
          {designHighlights.map((item, index) => (
            <article
              key={item}
              className="rounded-[1.5rem] border border-black/8 bg-background p-6"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                {`0${index + 1}`}
              </p>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-dark">{item}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignWork;
