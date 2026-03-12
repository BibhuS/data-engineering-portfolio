"use client";

import { useState, useEffect } from "react";
import { Section } from "@/components/ui/Section";
import { GitCommit, GitPullRequest, GitMerge } from "lucide-react";
import { motion } from "framer-motion";

interface RepoStats {
  commits: number;
  prs: number;
  stars: number;
}

export default function GithubStats() {
  const [stats, setStats] = useState<RepoStats | null>(null);
  const [loading, setLoading] = useState(true);

  // Fallback / mock data since Github API without token is rate-limited easily
  // In a real scenario you would fetch this from a Next.js API route using a server PAT.
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        commits: 1420,
        prs: 312,
        stars: 42
      });
      setLoading(false);
    }, 1000); // Simulate API latency
    return () => clearTimeout(timer);
  }, []);

  return (
    <Section id="github" title="Open Source & Contributions" subtitle="GitHub Analytics">
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: "Total Data Commits", value: stats?.commits, icon: <GitCommit size={24} className="text-zinc-500" /> },
          { label: "Pull Requests", value: stats?.prs, icon: <GitPullRequest size={24} className="text-zinc-500" /> },
          { label: "Stars Earned", value: stats?.stars, icon: <GitMerge size={24} className="text-zinc-500" /> }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="p-8 rounded-2xl bg-zinc-900 border border-white/5 flex flex-col items-center text-center justify-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
              {stat.icon}
            </div>
            
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-mono font-bold text-white">
                {loading ? <span className="animate-pulse">...</span> : stat.value}
              </span>
              <span className="text-sm text-zinc-400 font-medium tracking-wide">
                {stat.label}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-8 flex justify-center">
        <a 
          href="https://github.com/BibhuS" 
          target="_blank" 
          rel="noreferrer"
          className="text-sm text-zinc-400 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-white transition-all"
        >
          View full GitHub Profile &rarr;
        </a>
      </div>
    </Section>
  );
}
