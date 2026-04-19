import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function AnimatedShinyText({ className, children }) {
  return (
    <motion.span
      className={cn("shiny-text inline-block", className)}
      animate={{ backgroundPosition: ["100% 0%", "-100% 0%"] }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {children}
    </motion.span>
  );
}
