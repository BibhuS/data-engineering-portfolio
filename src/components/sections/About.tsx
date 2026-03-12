import { Section } from "@/components/ui/Section";
import Image from "next/image";

export default function About() {
  return (
    <Section id="about" title="About Me" subtitle="Story & Expertise">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
          <p>
            With over 13 years embedded in the trenches of data engineering, I specialize in transforming raw, 
            complex data into highly scalable, accessible, and performant data products.
          </p>
          <p>
            My journey bridges massive on-premise Big Data clusters (Hadoop, Hive) and modern, 
            elastic cloud environments. Whether it is building real-time IoT streaming platforms using Kafka and Spark, 
            or architecting massive Cloud Data Lakes on AWS, my focus is bridging the gap between infrastructure stability and business velocity.
          </p>
          <p>
            I thrive at the intersection of architecture design and hands-on coding. As a lead engineer, 
            I prioritize operational reliability, optimizing computational costs, and mentoring teams 
            to embrace scalable design patterns.
          </p>
        </div>
        
        <div className="relative">
          {/* Decorative elements to give a tech-focused premium layout */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-zinc-800 to-transparent rounded-2xl blur-xl opacity-50"></div>
          <div className="relative aspect-square md:aspect-[4/3] w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 group">
            <Image 
              src="/images/profile.png" 
              alt="Bibhu Bhushan Sinha - 3D Avatar" 
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover hover:scale-105 transition-all duration-700 z-10" 
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
