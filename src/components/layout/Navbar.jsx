import React from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="pointer-events-none fixed left-0 right-0 top-0 z-50 px-6 py-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter"
        >
          <Link to="/">
            VR <span className="text-accent">.</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass flex items-center gap-8 px-8 py-3"
        >
          <Link to="/" className="text-sm font-medium transition-colors hover:text-accent">
            Home
          </Link>
          <Link to="/projects" className="text-sm font-medium transition-colors hover:text-accent">
            Work
          </Link>
          <a href="/#about" className="text-sm font-medium transition-colors hover:text-accent">
            About
          </a>
          <a href="/#contact" className="text-sm font-medium transition-colors hover:text-accent">
            Contact
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <button className="glass flex items-center justify-center rounded-full p-3" aria-label="Open navigation">
            <Menu className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </nav>
  );
};

export default Navbar;
