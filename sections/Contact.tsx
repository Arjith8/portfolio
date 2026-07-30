"use client"
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin, XIcon, CodeforcesIcon } from "@/components/icons";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-12 rounded-2xl bg-gradient-to-br from-surface/40 to-surface/10 border border-surface relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Let's build something interesting.
          </h2>
          <p className="text-xl text-subtle mb-12 max-w-2xl mx-auto">
            Currently open to new opportunities, collaborations, and discussions about machine learning, systems engineering, or just cool tech.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="mailto:arjith@example.com"
              className="flex items-center gap-2 px-8 py-4 bg-foreground text-background font-semibold rounded-lg hover:bg-subtle hover:scale-105 transition-all group"
            >
              <Mail className="w-5 h-5" />
              Email Me
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="flex gap-4">
              <a 
                href="https://github.com/arjith"
                target="_blank"
                className="p-4 bg-surface/50 border border-surface rounded-lg text-foreground hover:bg-surface hover:text-accent-secondary transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com/in/arjith"
                target="_blank"
                className="p-4 bg-surface/50 border border-surface rounded-lg text-foreground hover:bg-surface hover:text-accent-secondary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://x.com/Arjith88"
                target="_blank"
                className="p-4 bg-surface/50 border border-surface rounded-lg text-foreground hover:bg-surface hover:text-accent-primary transition-colors flex items-center gap-2 font-medium"
              >
                <XIcon className="w-5 h-5" />
              </a>
              <a 
                href="https://codeforces.com/profile/arjith-x11"
                target="_blank"
                className="p-4 bg-surface/50 border border-surface rounded-lg text-foreground hover:bg-surface hover:text-accent-primary transition-colors flex items-center gap-2 font-medium"
              >
                <CodeforcesIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
