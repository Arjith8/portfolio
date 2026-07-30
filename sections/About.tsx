"use client"
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import roadmapData from "@/content/roadmap.json";

export default function About() {
  const cards = [
    {
      title: "Software Engineering",
      skills: ["Backend Architecture", "APIs", "Databases", "Docker", "CI/CD"],
    },
    {
      title: "Machine Learning",
      skills: ["PyTorch", "Neural Networks", "Diffusion Models", "Transformers", "Computer Vision"],
    },
    {
      title: "Systems",
      skills: ["Linux", "Networking", "Observability", "Cloud", "Containers"],
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12"
        >
          About Me
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-surface/30 border border-surface hover:-translate-y-2 transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold mb-4 text-accent-primary">{card.title}</h3>
              <ul className="space-y-2">
                {card.skills.map(skill => (
                  <li key={skill} className="flex items-center gap-2 text-subtle">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-secondary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Current Focus Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-xl bg-surface/20 border border-surface"
        >
          <h3 className="text-2xl font-bold mb-6 text-foreground">Current Focus</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {roadmapData.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 text-sm"
              >
                {item.status === "completed" ? (
                  <CheckCircle2 className="w-5 h-5 text-success" />
                ) : (
                  <Circle className="w-5 h-5 text-muted" />
                )}
                <span className={item.status === "completed" ? "text-foreground" : "text-subtle"}>
                  {item.title}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
