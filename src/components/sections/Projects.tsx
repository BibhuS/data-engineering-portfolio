"use client";

import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { ArrowUpRight, Database, Server, Webhook } from "lucide-react";

const projects = [
  {
    title: "Real-time IoT Streaming Platform",
    role: "Lead Data Engineer",
    description: 
      "Architected a high-throughput streaming pipeline to process millions of IoT telemetry events daily across international manufacturing sites.",
    problem: "Existing batch processes failed to detect equipment anomalies before critical failures occurred, leading to millions in hardware downtime.",
    solution: "Designed an event-driven Kafka cluster feeding into Spark Streaming micro-batches. Integrated an ElasticSearch sink for sub-second anomaly detection dashboards.",
    tech: ["Kafka", "Spark Streaming", "ElasticSearch", "AWS IoT Core"],
    metrics: ["1M+ Events/Second", "< 500ms Latency", "99.99% Uptime"],
    icon: <Webhook size={24} className="text-blue-400" />
  },
  {
    title: "Enterprise Cloud Data Lake",
    role: "Data Platform Architect",
    description: 
      "Migrated a legacy on-premise Hadoop monolith to a serverless AWS Data Lake architecture serving data science and BI workloads.",
    problem: "On-premise HDFS was too expensive to scale vertically, and query latency across segmented clusters was crippling the analytics team.",
    solution: "Built a centralized S3 Data Lake governed by AWS Lake Formation. Designed scalable ETL pipelines orchestrated via Airflow using AWS Glue and Athena, managed entirely by Terraform.",
    tech: ["AWS Glue", "Athena", "S3", "Terraform", "Airflow"],
    metrics: ["10PB+ Data Migrated", "70% Cost Reduction", "Zero-downtime Cutover"],
    icon: <Database size={24} className="text-purple-400" />
  },
  {
    title: "Hybrid Batch/Streaming Financial Ledger",
    role: "Senior Big Data Engineer",
    description: 
      "Developed a robust financial reconciliation engine ensuring transactional integrity across diverse banking protocols.",
    problem: "Reconciliation of inter-bank transfers took 24+ hours, preventing real-time exposure analytics.",
    solution: "Implemented a hybrid lambda architecture using Spark (Scala) for massive batch history joining against real-time Kafka streams in Cassandra to enable real-time risk exposure.",
    tech: ["Spark (Scala)", "Cassandra", "Kafka", "Hadoop"],
    metrics: ["Sub-second Reconciliation", "Strict ACID Compliance", "$10B+ Daily Volume"],
    icon: <Server size={24} className="text-green-400" />
  }
];

export default function Projects() {
  return (
    <Section id="projects" title="Featured Architecture" subtitle="Case Studies">
      <div className="space-y-24">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row gap-12 group"
          >
            {/* Project Details side */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <div className="mb-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-blue-500/20 bg-blue-500/10 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                  {project.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-white">{project.title}</h3>
                  <p className="text-blue-400 font-medium">{project.role}</p>
                </div>
              </div>

              <p className="text-lg text-zinc-300 mb-6 font-medium">
                {project.description}
              </p>

              <div className="space-y-4 text-zinc-400 mb-8">
                <div>
                  <strong className="text-white block mb-1">The Problem:</strong>
                  {project.problem}
                </div>
                <div>
                  <strong className="text-white block mb-1">Architecture Strategy:</strong>
                  {project.solution}
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div>
                  <div className="text-xs uppercase tracking-wider text-zinc-500 font-bold mb-3">Core Stack</div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <Badge key={t} className="border-blue-500/30 bg-blue-500/10 text-blue-200">{t}</Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-x-8 gap-y-4 pt-6 border-t border-white/10">
                  {project.metrics.map(metric => (
                    <div key={metric} className="flex items-center gap-2 text-sm font-semibold text-white">
                      <ArrowUpRight size={16} className="text-blue-400" />
                      {metric}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Simulated Architecture Diagram Side */}
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-video lg:aspect-square w-full rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden group-hover:border-blue-500/30 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-500 flex items-center justify-center">
                {/* Abstract mockup representing architectural pipelines */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="w-full h-1/4 rounded bg-blue-900/10 border border-blue-500/20 flex items-center justify-center text-blue-300 text-sm font-mono relative overflow-hidden backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent -translate-x-full animate-[shimmer_3s_infinite]" />
                    Ingestion Layer
                  </div>
                  <div className="flex justify-between h-1/3">
                    <div className="w-[30%] h-full rounded bg-indigo-900/10 border border-indigo-500/20 flex items-center justify-center text-indigo-300 text-sm font-mono relative overflow-hidden backdrop-blur-sm">
                      Stream Processing
                    </div>
                    <div className="w-[30%] h-full rounded bg-indigo-900/10 border border-indigo-500/20 flex items-center justify-center text-indigo-300 text-sm font-mono relative overflow-hidden backdrop-blur-sm">
                      Batch Processing
                    </div>
                  </div>
                  <div className="w-full h-1/4 rounded bg-cyan-900/10 border border-cyan-500/20 flex items-center justify-center text-cyan-300 text-sm font-mono relative overflow-hidden backdrop-blur-sm">
                     Serving & Distribution Layer
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
