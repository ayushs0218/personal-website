import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function BorderBeam({
  className,
  duration = 8,
  reverse = false,
}) {
  return (
    <motion.div
      className={cn("border-beam", className)}
      animate={{ "--beam-angle": reverse ? ["360deg", "0deg"] : ["0deg", "360deg"] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}
