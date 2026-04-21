import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useSpring, useTransform } from "framer-motion";

const INTERACTIVE_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

const springConfig = {
  stiffness: 100,
  damping: 28,
  mass: 1,
};

const InteractiveHero = () => {
  const heroRef = useRef(null);
  const [isInteractive, setIsInteractive] = useState(false);

  // Initial state at 50 for equal split
  const revealX = useSpring(50, springConfig);

  useEffect(() => {
    const mediaQuery = window.matchMedia(INTERACTIVE_QUERY);

    const syncInteractiveMode = () => {
      const enabled = mediaQuery.matches;
      setIsInteractive(enabled);
      if (!enabled) {
        revealX.set(50);
      }
    };

    syncInteractiveMode();
    mediaQuery.addEventListener("change", syncInteractiveMode);
    return () => mediaQuery.removeEventListener("change", syncInteractiveMode);
  }, [revealX]);

  const handlePointerMove = (event) => {
    if (!isInteractive || !heroRef.current) return;

    const bounds = heroRef.current.getBoundingClientRect();
    const relativeX = ((event.clientX - bounds.left) / bounds.width) * 100;
    
    // Invert reveal so moving toward text reveals its side
    revealX.set(100 - relativeX);
  };

  const handlePointerLeave = () => {
    if (!isInteractive) return;
    revealX.set(50);
  };

  // Mask for Designer (Left side of screen)
  const leftMask = useMotionTemplate`polygon(0 0, ${revealX}% 0, ${revealX}% 100%, 0 100%)`;
  
  // Parallax for portraits (subtle)
  const imageTranslateX = useTransform(revealX, [0, 100], ["-2%", "2%"]);
  
  // Text movement and opacity
  // Designer (Left) reveals as revealX goes from 50 to 100 (Mouse Left)
  const designerOpacity = useTransform(revealX, [40, 60], [0, 1]);
  const designerX = useTransform(revealX, [40, 100], [-30, 0]);
  
  // Coder (Right) reveals as revealX goes from 50 to 0 (Mouse Right)
  const coderOpacity = useTransform(revealX, [40, 60], [1, 0]);
  const coderX = useTransform(revealX, [0, 60], [0, 30]);

  return (
    <section
      id="home"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-screen w-full overflow-hidden bg-white text-[#333]"
    >
      <div className="relative mx-auto h-full w-full max-w-[1920px]">
        
        {/* Desktop Interactive Reveal */}
        <div className="relative hidden h-full w-full lg:block">
          
          {/* Layer 1: Coder (Right half portrait and text) */}
          <div className="absolute inset-0 z-0 bg-white">
            <div className="hero-halftone absolute inset-0 opacity-[0.15]" />
            <div className="absolute right-[10%] top-[20%] h-[600px] w-[600px] rounded-full bg-[#a8d7d7]/10 blur-[150px]" />
            
            {/* Coder Portrait */}
            <motion.div 
              style={{ x: imageTranslateX }}
              className="absolute inset-x-0 top-0 bottom-0 flex items-center justify-center pt-10"
            >
              <img
                src="/hero/coder.png"
                alt="Coder"
                className="h-[88vh] w-auto object-contain select-none"
                draggable="false"
              />
            </motion.div>

            {/* Coder Text (Positioned closer to edge, away from center) */}
            <motion.div 
              style={{ opacity: coderOpacity, x: coderX }}
              className="absolute top-0 bottom-0 right-[5%] xl:right-[8%] flex items-center justify-center pb-20"
            >
              <div className="text-right">
                <h1 className="text-[5.5rem] font-bold leading-tight tracking-[-0.04em] text-[#333]">
                  {"<coder>"}
                </h1>
                <p className="mt-4 text-[1.1rem] font-medium leading-[1.6] text-[#888] max-w-[320px] ml-auto">
                  Front end developer who writes <br/> clean, elegant and efficient code.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Layer 2: Designer (Left half portrait and text) revealed by mask */}
          <motion.div 
            style={{ clipPath: leftMask }}
            className="absolute inset-0 z-10 bg-white"
          >
            <div className="absolute left-[10%] top-[20%] h-[600px] w-[600px] rounded-full bg-[#fbd99d]/15 blur-[150px]" />
            
            {/* Designer Portrait */}
            <motion.div 
              style={{ x: imageTranslateX }}
              className="absolute inset-x-0 top-0 bottom-0 flex items-center justify-center pt-10"
            >
              <img
                src="/hero/designer.png"
                alt="Designer"
                className="h-[88vh] w-auto object-contain select-none"
                draggable="false"
              />
            </motion.div>

            {/* Designer Text (Positioned closer to edge, away from center) */}
            <motion.div 
              style={{ opacity: designerOpacity, x: designerX }}
              className="absolute top-0 bottom-0 left-[5%] xl:left-[8%] flex items-center justify-center pb-20"
            >
              <div className="text-left">
                <h1 className="text-[5.5rem] font-bold leading-tight tracking-[-0.04em] text-[#333]">
                  designer
                </h1>
                <p className="mt-4 text-[1.1rem] font-medium leading-[1.6] text-[#888] max-w-[320px]">
                  Product designer specialising in UI <br/> design and design systems.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Invisible Divider */}
          <div className="absolute inset-y-0 left-0 right-0 z-20 pointer-events-none flex items-center justify-center">
             <div className="h-full w-0 border-r border-transparent" />
          </div>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden flex h-full flex-col items-center justify-center px-6">
          <div className="mb-8 flex flex-col items-center">
            <h1 className="text-[3.5rem] font-bold tracking-tight text-[#333]">designer</h1>
            <p className="text-[#888] font-medium">Product Designer</p>
          </div>
          <div className="relative aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-2xl bg-gray-50 mb-8 border border-gray-100 shadow-sm">
            <img src="/hero/coder.png" className="h-full w-full object-cover" alt="Vignesh" />
          </div>
          <div className="flex flex-col items-center">
            <h1 className="text-[3.5rem] font-bold tracking-tight text-[#333]">{"<coder>"}</h1>
            <p className="text-[#888] font-medium">UI Engineer</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveHero;




