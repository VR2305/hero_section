import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const StackedCard = ({ slug, title, category, description, image }) => {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
      <Link
        to={`/project/${slug}`}
        className="group relative flex h-full flex-col gap-5 rounded-[1.75rem] border border-black/8 bg-white/80 p-6 shadow-[0_20px_45px_rgba(0,0,0,0.07)] transition-all duration-300 hover:bg-white"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">{category}</span>
            <h3 className="text-2xl font-bold tracking-tight text-dark">{title}</h3>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/8 bg-background transition-colors group-hover:bg-accent group-hover:text-white">
            <ArrowRight className="h-5 w-5 -rotate-45 transition-transform group-hover:rotate-0" />
          </div>
        </div>

        <p className="text-sm leading-6 text-secondary-text">{description}</p>

        <div className="overflow-hidden rounded-[1.25rem] border border-black/6 bg-[#ebe7df]">
          <img src={image} alt={title} className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
      </Link>
    </motion.div>
  );
};

export default StackedCard;
