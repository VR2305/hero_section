import { useState, useEffect } from "react";

/**
 * Tracks the mouse position relative to the screen.
 * Returns a percentage (0-100) for horizontal position.
 */
export const useMousePosition = () => {
  const [position, setPosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Calculate percentage from 0 to 100
      const xPercent = (e.clientX / window.innerWidth) * 100;
      const yPercent = (e.clientY / window.innerHeight) * 100;
      
      setPosition({ x: xPercent, y: yPercent });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return position;
};
