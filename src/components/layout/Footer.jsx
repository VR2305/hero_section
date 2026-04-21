import React from "react";
import { profile } from "@/data/profile";

const footerLinks = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Behance", href: profile.links.behance },
];

const Footer = () => {
  return (
    <footer className="px-6 pb-10 pt-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 border-t border-black/10 pt-8 text-sm text-secondary-text md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-dark">{profile.name}</p>
          <p className="mt-1">UI Engineer focused on thoughtful digital product experiences.</p>
        </div>

        <div className="flex flex-wrap gap-6">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="font-semibold transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
