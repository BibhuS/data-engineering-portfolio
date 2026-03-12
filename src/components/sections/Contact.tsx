"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <Section id="contact" className="py-24 md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl flex flex-col items-center text-center mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-300 mb-8">
          <span>06. What's Next?</span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-8">
          Get In Touch
        </h2>
        
        <p className="text-xl text-zinc-400 mb-12 leading-relaxed">
          I am currently open to exploring high-impact roles as a Senior Data Engineer or Data Architect. 
          Whether you have a massive data platform challenge to solve, or just want to talk shop about event-driven architectures, my inbox is always open.
        </p>

        <a
          href="mailto:bibhu@example.com"
          className="group inline-flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-md font-semibold text-lg hover:bg-zinc-200 transition-all duration-300"
        >
          <Mail size={20} />
          Say Hello
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </Section>
  );
}
