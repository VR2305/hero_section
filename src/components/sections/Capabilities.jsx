import React from "react";

const skillGroups = [
  {
    title: "UI Engineering",
    items: ["React.js", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Design",
    items: ["Figma", "Adobe Illustrator", "Adobe Photoshop"],
  },
  {
    title: "Tools & Technologies",
    items: ["Firebase", "Git & GitHub", "AI Tools"],
  },
  {
    title: "Core Strengths",
    items: [
      "UI Development",
      "Responsive Design",
      "Design-to-Code Implementation",
      "Component-Based Architecture",
    ],
  },
];

const SkillsVisual = () => {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col gap-4">
          <span className="text-sm font-bold uppercase tracking-widest text-accent">Skills</span>
          <h2 className="text-5xl font-black uppercase tracking-tighter text-dark">Skills</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-[1.75rem] border border-black/8 bg-white/80 p-8 shadow-[0_18px_45px_rgba(0,0,0,0.06)]"
            >
              <h3 className="text-2xl font-black uppercase tracking-tight text-dark">{group.title}</h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/8 bg-background px-4 py-2 text-sm font-semibold text-dark"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsVisual;
