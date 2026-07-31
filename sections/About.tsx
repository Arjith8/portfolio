"use client"
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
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
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-3xl md:text-5xl font-medium leading-tight text-foreground">
            "I don't want to just use machine learning.<br className="hidden md:block"/>
            <span className="text-subtle">I want to understand every equation well enough to build it from scratch.</span>"
          </p>
        </motion.div>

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

      </div>
    </section>
  );
}
