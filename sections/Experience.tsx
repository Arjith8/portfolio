"use client"
import { motion } from "framer-motion";
import experienceData from "@/content/experience.json";

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-surface/10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16"
        >
          Experience
        </motion.h2>

        <div className="relative border-l-2 border-surface pl-8 ml-4 space-y-16">
          {experienceData.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-background border-4 border-accent-secondary" />
              <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2">
                <h3 className="text-2xl font-bold text-foreground">{exp.company}</h3>
                <span className="font-mono text-accent-primary text-sm">{exp.date}</span>
              </div>
              <p className="text-lg text-subtle mb-4">{exp.role}</p>
              
              <div className="bg-surface/30 border border-surface rounded-lg p-6">
                <p className="text-foreground mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.highlights.map(highlight => (
                    <span 
                      key={highlight} 
                      className="px-3 py-1 bg-background border border-surface rounded-full text-xs text-subtle"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
