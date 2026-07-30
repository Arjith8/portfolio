"use client"
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import projectsData from "@/content/projects.json";
import { ExternalLink, ChevronRight, X } from "lucide-react";
import { GithubIcon as Github } from "@/components/icons";
import Link from "next/link";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedProject(project.id)}
              className={`p-6 rounded-xl bg-surface/20 border border-surface cursor-pointer hover:bg-surface/40 hover:-translate-y-2 transition-all duration-300 group ${project.id === 'theml' ? 'md:col-span-2 lg:col-span-3 bg-surface/30' : ''}`}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className={`font-bold ${project.id === 'theml' ? 'text-4xl text-accent-primary' : 'text-2xl text-foreground'}`}>
                  {project.title}
                </h3>
                <div className="flex gap-2">
                  <Link href={project.github} onClick={e => e.stopPropagation()} target="_blank" className="p-2 bg-surface/50 rounded-lg hover:text-accent-secondary transition-colors">
                    <Github className="w-5 h-5" />
                  </Link>
                  {project.demo && (
                    <Link href={project.demo} onClick={e => e.stopPropagation()} target="_blank" className="p-2 bg-surface/50 rounded-lg hover:text-accent-secondary transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </Link>
                  )}
                </div>
              </div>
              <p className="text-subtle mb-6 text-lg">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.techStack.map(tech => (
                  <span key={tech} className="px-3 py-1 bg-surface border border-overlay rounded-full text-xs font-mono text-muted">
                    {tech}
                  </span>
                ))}
              </div>

              {project.id === 'theml' && (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-surface">
                  <div>
                    <h4 className="font-semibold text-accent-secondary mb-3">Implemented</h4>
                    <ul className="space-y-1">
                      {project.implemented?.map(item => (
                        <li key={item} className="text-sm text-subtle flex items-center gap-2">
                          <div className="w-1 h-1 bg-success rounded-full" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-primary mb-3">Roadmap</h4>
                    <ul className="space-y-1">
                      {project.roadmap?.map(item => (
                        <li key={item} className="text-sm text-subtle flex items-center gap-2">
                          <ChevronRight className="w-3 h-3 text-muted" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
