"use client"
import { motion } from "framer-motion";

export default function TechStack() {
  const stack = {
    "Languages": ["Python", "Go", "Rust", "TypeScript", "SQL"],
    "Frontend": ["Next.js", "React", "Tailwind CSS"],
    "Backend": ["FastAPI", "Flask", "Django", "Express"],
    "Infrastructure": ["Docker", "GitHub Actions", "Azure", "Cloud Run", "PostgreSQL"],
    "Observability": ["Grafana", "Prometheus", "Loki", "Tempo", "OpenTelemetry"],
    "Machine Learning": ["PyTorch", "NumPy", "Pandas", "OpenCV", "Transformers"]
  };

  return (
    <section id="stack" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16"
        >
          Tech Stack
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(stack).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="text-xl font-semibold mb-4 text-accent-primary border-b border-surface pb-2">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map(item => (
                  <span 
                    key={item} 
                    className="px-3 py-1.5 bg-surface/30 border border-surface rounded-md text-sm text-foreground hover:bg-surface transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
