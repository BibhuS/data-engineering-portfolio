"use client";

import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";

const techCategories = [
  {
    category: "Big Data & Compute",
    skills: ["Spark (Scala, PySpark)", "Hadoop Ecosystem", "Hive", "Databricks"],
  },
  {
    category: "Streaming & Messaging",
    skills: ["Kafka", "Spark Streaming", "Real-time IoT Pipelines"],
  },
  {
    category: "Cloud (AWS Native)",
    skills: ["Glue", "Athena", "S3", "Lambda", "Step Functions", "DynamoDB"],
  },
  {
    category: "Orchestration & DevOps",
    skills: ["Airflow", "Terraform", "Control-M", "CI/CD"],
  },
  {
    category: "Data Stores & Search",
    skills: ["Cassandra", "ElasticSearch", "Kibana", "PostgreSQL"],
  },
];

export default function TechStack() {
  return (
    <Section id="tech" title="Tech Stack" subtitle="Core Competencies">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {techCategories.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-white/10 transition-colors"
          >
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-sm font-bold text-zinc-400">
                0{index + 1}
              </span>
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Badge key={skill} variant="outline" className="border-zinc-700/50 bg-zinc-800/30">
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
