import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";

const contactLinks = [
  {
    label: "Email",
    value: "vickyravi4231@gmail.com",
    href: "mailto:vickyravi4231@gmail.com",
  },
  {
    label: "Phone",
    value: "9940105128",
    href: "tel:9940105128",
  },
  {
    label: "GitHub",
    value: "github.com/VR2305",
    href: "https://github.com/VR2305",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/vignesh-raj-r-85aa13259",
    href: "https://www.linkedin.com/in/vignesh-raj-r-85aa13259/",
  },
  {
    label: "Behance",
    value: "behance.net/vickyravi",
    href: "https://www.behance.net/vickyravi",
  },
];

const Contact = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    console.log("Form Submitted:", Object.fromEntries(formData.entries()));
    alert("Thanks for your message! I'll get back to you soon.");
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid grid-cols-1 gap-10 rounded-[2rem] border border-black/8 bg-white/80 p-8 shadow-[0_20px_45px_rgba(0,0,0,0.06)] md:grid-cols-[0.95fr_1.05fr] md:p-12">
        <div className="space-y-6">
          <span className="text-sm font-bold uppercase tracking-widest text-accent">Contact</span>
          <h2 className="text-5xl font-black uppercase tracking-tighter text-dark">Contact</h2>
          <p className="text-lg leading-8 text-secondary-text">
            I&apos;m open to opportunities in UI engineering, frontend development, and
            design-driven product roles. Feel free to reach out for collaborations, freelance
            work, or full-time roles.
          </p>

          <div className="space-y-4 pt-2">
            {contactLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="flex flex-col rounded-[1.25rem] border border-black/8 bg-background px-5 py-4 transition-colors hover:border-accent/30"
              >
                <span className="text-xs font-bold uppercase tracking-widest text-accent">{item.label}</span>
                <span className="mt-2 text-sm font-medium text-dark">{item.value}</span>
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative flex flex-col gap-6 rounded-[1.75rem] border border-black/8 bg-background p-6 md:p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="ml-1 text-xs font-bold uppercase tracking-widest text-secondary-text">
                Name
              </label>
              <Input
                name="name"
                placeholder="Your name"
                className="h-14 rounded-2xl border-black/10 bg-white px-6 focus-visible:ring-accent"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="ml-1 text-xs font-bold uppercase tracking-widest text-secondary-text">
                Email
              </label>
              <Input
                name="email"
                type="email"
                placeholder="your@email.com"
                className="h-14 rounded-2xl border-black/10 bg-white px-6 focus-visible:ring-accent"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="ml-1 text-xs font-bold uppercase tracking-widest text-secondary-text">
              Message
            </label>
            <textarea
              name="message"
              placeholder="Tell me about your project or opportunity..."
              className="min-h-[180px] rounded-2xl border border-black/10 bg-white p-6 text-sm font-medium outline-none transition-all focus-visible:ring-2 focus-visible:ring-accent"
              required
            />
          </div>

          <Button type="submit" size="lg" className="group h-14 rounded-2xl bg-dark text-white font-bold hover:bg-accent">
            Send Message
            <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
