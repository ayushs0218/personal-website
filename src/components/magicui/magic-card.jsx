import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const MagicCard = forwardRef(function MagicCard(
  { className, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn("magic-card", className)}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
        event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
      }}
      {...props}
    >
      {children}
    </div>
  );
});
