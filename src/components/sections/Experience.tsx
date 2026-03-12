"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";

const timelineDocs = [
  {
    role: "Senior Data Engineer",
    company: "Fintech Leader",
    period: "2019 - Present",
    description: "Spearheaded the migration of legacy Oracle databases to a fully serverless AWS data lake. Designed real-time event-driven transaction architectures.",
    impacts: [
      "Led a team of 4 data engineers scaling Snowflake and Databricks clusters.",
      "Reduced cloud compute spending by $2M annually via optimized AWS Step Functions and Glue jobs."
    ]
  },
  {
    role: "Big Data Consultant",
    company: "Global IT Services",
    period: "2015 - 2019",
    description: "Built scalable IoT data streaming platforms for manufacturing clients across Europe and the UK.",
    impacts: [
      "Architected a Hadoop/Hive data warehouse ingesting 5TB of sensor data daily.",
      "Introduced continuous integration (CI/CD) specifically tuned for Spark deployments."
    ]
  },
  {
    role: "Data Engineer",
    company: "Banking Corporation",
    period: "2011 - 2015",
    description: "Developed and maintained massive ETL processing pipelines orchestrating historical financial ledger data.",
    impacts: [
      "Wrote complex Scala optimizations for Spark to cut nightly batch times by 40%.",
      "Automated infrastructure provisioning using Terraform."
    ]
  }
];

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Career Timeline">
      <div className="relative border-l border-zinc-800 ml-3 md:ml-6 space-y-16">
        {timelineDocs.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="relative pl-8 md:pl-16"
          >
            {/* Timeline Dot */}
            <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-white ring-4 ring-black" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white">{item.role}</h3>
                <h4 className="text-lg text-zinc-400 font-medium">{item.company}</h4>
              </div>
              <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-zinc-300 whitespace-nowrap">
                {item.period}
              </span>
            </div>

            <p className="text-zinc-400 mb-6 leading-relaxed">
              {item.description}
            </p>

            <ul className="space-y-3">
              {item.impacts.map((impact, i) => (
                <li key={i} className="flex gap-3 text-zinc-300">
                   <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-zinc-600" fill="currentColor" viewBox="0 0 20 20">
                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                   </svg>
                   <span>{impact}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
