"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glow?: "purple" | "green" | "amber" | "red" | "none";
}

const glowColors = {
  purple: "hover:shadow-[0_0_40px_-10px_rgba(143,0,255,0.3)]",
  green: "hover:shadow-[0_0_40px_-10px_rgba(34,197,94,0.3)]",
  amber: "hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.3)]",
  red: "hover:shadow-[0_0_40px_-10px_rgba(239,68,68,0.3)]",
  none: "",
};

export function Card({
  hover = false,
  glow = "none",
  className,
  children,
  ...props
}: CardProps) {
  if (hover) {
    return (
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={cn(
          "glass-card rounded-2xl transition-shadow duration-300",
          glowColors[glow],
          className
        )}
        {...(props as React.ComponentProps<typeof motion.div>)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div
      className={cn("glass-card rounded-2xl", className)}
      {...props}
    >
      {children}
    </div>
  );
}
