import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const SkillNode = ({ name, icon: Icon, delay = 0, x = 0, y = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      animate={{ 
        y: [y, y + 15, y],
        x: [x, x + 5, x]
      }}
      transition={{ 
        duration: 4, 
        repeat: Infinity, 
        delay,
        opacity: { duration: 0.5 }
      }}
      className="absolute"
      style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
    >
      <Card className="glass px-6 py-4 flex items-center gap-3 border-white/40 shadow-2xl backdrop-blur-2xl">
        {Icon && <Icon className="w-5 h-5 text-accent" />}
        <span className="font-bold text-dark text-sm tracking-tight">{name}</span>
      </Card>
    </motion.div>
  );
};

export default SkillNode;
