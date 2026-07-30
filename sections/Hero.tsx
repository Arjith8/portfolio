"use client"
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin, XIcon, CodeforcesIcon } from "@/components/icons";
import HeroTerminal from "@/components/HeroTerminal";
import HeroName from "@/components/HeroName";
import Link from "next/link";

const typingPhrases = [
  "Building neural networks from scratch.",
  "Solving Codeforces every morning.",
  "Scaling backend systems.",
  "Learning distributed systems.",
  "Obsessed with understanding how things work."
];

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const phraseInterval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
    }, 4000);
    return () => clearInterval(phraseInterval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 overflow-hidden relative">
      <div className="max-w-6xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div className="flex flex-col items-start z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HeroName />
            <div className="flex flex-wrap gap-3 mb-6 text-subtle text-lg md:text-xl font-medium">
              <span>Software Engineer</span>
              <span className="text-muted hidden md:inline">•</span>
              <span>Machine Learning Engineer</span>
              <span className="text-muted hidden md:inline">•</span>
              <span>Backend Systems</span>
            </div>
            
            <div className="h-8 mb-10 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phraseIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="font-mono text-accent-primary"
                >
                  &gt; {typingPhrases[phraseIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link 
                href="#projects"
                className="group flex items-center gap-2 px-6 py-3 bg-foreground text-background font-semibold rounded-lg hover:bg-subtle transition-colors"
              >
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="https://x.com/Arjith88"
                target="_blank"
                className="flex items-center gap-2 px-6 py-3 border border-surface bg-surface/50 hover:bg-surface text-foreground font-semibold rounded-lg transition-colors"
              >
                <XIcon className="w-4 h-4" />
              </Link>
              <Link
                href="https://github.com/arjith8"
                target="_blank"
                className="p-3 border border-surface bg-surface/50 hover:bg-surface text-foreground rounded-lg transition-colors"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="https://linkedin.com/in/arjith-a-r-35ba43284"
                target="_blank"
                className="p-3 border border-surface bg-surface/50 hover:bg-surface text-foreground rounded-lg transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="https://codeforces.com/profile/arjith-x11"
                target="_blank"
                className="p-3 border border-surface bg-surface/50 hover:bg-surface text-foreground rounded-lg transition-colors"
              >
                <CodeforcesIcon className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Terminal */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full z-10"
        >
          <HeroTerminal />
        </motion.div>
      </div>
    </section>
  );
}
