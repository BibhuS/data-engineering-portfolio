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
            {/* Fallback pattern if image is not immediately available, replacing with a cool data mesh vibe */}
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 overflow-hidden">
               <svg className="w-full h-full opacity-30 text-zinc-700" fill="none" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5" d="M 10 50 L 30 20 L 70 80 L 90 50" />
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5" d="M 20 80 L 50 50 L 80 20" />
                 <circle cx="30" cy="20" r="2" fill="currentColor" />
                 <circle cx="70" cy="80" r="2" fill="currentColor" />
                 <circle cx="50" cy="50" r="2" fill="currentColor" />
               </svg>
            </div>
            
            {/* If the user has a local headshot at public/images/profile.jpg we could put it here like this: 
              <Image src="/images/profile.jpg" alt="Bibhu Bhushan Sinha" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-500 z-10" /> 
            */}
          </div>
        </div>
      </div>
    </Section>
  );
}
