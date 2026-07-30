"use client"
import { motion } from "framer-motion";

export default function Philosophy() {
  const principles = [
    {
      title: "Understand before using.",
      desc: "High-level abstractions are useful, but understanding the underlying mechanisms allows for better debugging and optimization."
    },
    {
      title: "Build before optimizing.",
      desc: "Make it work, make it right, make it fast. Premature optimization is the root of all evil."
    },
    {
      title: "Measure before assuming.",
      desc: "Use observability tools and metrics to guide decisions instead of relying on gut feelings."
    }
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="text-3xl md:text-5xl font-medium leading-tight text-foreground mb-8">
            "I don't want to just use machine learning.<br/>
            <span className="text-subtle">I want to understand every equation well enough to build it from scratch.</span>"
          </p>
          <div className="w-24 h-1 bg-accent-primary mx-auto rounded-full opacity-50" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="p-6 rounded-xl bg-surface/20 border border-surface hover:bg-surface/40 transition-colors"
            >
              <h3 className="text-lg font-bold text-accent-secondary mb-3">{p.title}</h3>
              <p className="text-subtle text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
