"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-20 md:py-32 scroll-mt-20 ${className}`}
    >
      <div className="container mx-auto px-6 md:px-12">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 md:mb-16"
          >
            {subtitle && (
              <p className="text-zinc-500 font-medium tracking-wider text-sm uppercase mb-2">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6 flex items-center gap-4">
                {title}
                <span className="h-[1px] bg-white/10 flex-1 ml-4 sm:ml-8" />
              </h2>
            )}
          </motion.div>
        )}
        
        {children}
      </div>
    </section>
  );
}
