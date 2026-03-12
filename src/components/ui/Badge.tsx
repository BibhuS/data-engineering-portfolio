"use client";

import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "outline" | "solid";
  className?: string;
}

export function Badge({ children, variant = "outline", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        variant === "outline"
          ? "border-zinc-700 text-zinc-300 bg-transparent"
          : "border-transparent bg-white/10 text-white"
      } ${className}`}
    >
      {children}
    </span>
  );
}
