import React from "react";
import InteractiveHero from "@/components/sections/InteractiveHero";
import ProjectCategories from "@/components/sections/ProjectCategories";
import Capabilities from "@/components/sections/Capabilities";
import Experience from "@/components/sections/Experience";
import About from "@/components/sections/About";
import VisualDesign from "@/components/sections/VisualDesign";
import Contact from "@/components/sections/Contact";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Home = () => {
  return (
    <main className="min-h-screen bg-background text-dark">
      <Navbar />
      <InteractiveHero />
      <ProjectCategories />
      <Capabilities />
      <Experience />
      <About />
      <VisualDesign />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
