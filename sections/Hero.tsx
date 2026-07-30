"use client"
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin, XIcon } from "@/components/icons";
import Link from "next/link";

const typingPhrases = [
  "Building neural networks from scratch.",
  "Solving Codeforces every morning.",
  "Scaling backend systems.",
  "Learning distributed systems.",
  "Obsessed with understanding how things work."
];

const terminalSequence = [
  { cmd: "python train.py", output: "Epoch 0\\nLoss 0.89\\n...\\nEpoch 50\\nLoss 0.17\\n...\\nEpoch 100\\nLoss 0.02\\n\\nTraining Complete." },
  { cmd: "git commit -m \"Implement Momentum Optimizer\"", output: "[main 84b29c] Implement Momentum Optimizer\\n 1 file changed, 14 insertions(+), 2 deletions(-)" },
  { cmd: "submit solution.cpp", output: "Compiling...\\nRunning Test Case 1...\\n...\\nAccepted\\nCodeforces #1342A" }
];

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [termIndex, setTermIndex] = useState(0);

  useEffect(() => {
    const phraseInterval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
    }, 4000);
    return () => clearInterval(phraseInterval);
  }, []);

  useEffect(() => {
    const termInterval = setInterval(() => {
      setTermIndex((prev) => (prev + 1) % terminalSequence.length);
    }, 5000);
    return () => clearInterval(termInterval);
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
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
              Arjith A R
            </h1>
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
            </div>
          </motion.div>
        </div>

        {/* Right Side - Terminal */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full h-80 rounded-xl bg-[#1f1d2e] border border-surface shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Terminal Header */}
          <div className="h-10 bg-[#2a273f] border-b border-[#393552] flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-[#eb6f92]" />
            <div className="w-3 h-3 rounded-full bg-[#f6c177]" />
            <div className="w-3 h-3 rounded-full bg-[#9ccfd8]" />
            <span className="ml-2 text-xs font-mono text-[#908caa]">arjith@dev ~ bash</span>
          </div>
          {/* Terminal Body */}
          <div className="flex-1 p-6 font-mono text-sm overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={termIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-2"
              >
                <div className="flex gap-2 text-accent-primary">
                  <span>$</span>
                  <span className="text-foreground">{terminalSequence[termIndex].cmd}</span>
                </div>
                <div className="text-[#908caa] whitespace-pre-wrap">
                  {terminalSequence[termIndex].output}
                </div>
                <motion.div 
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className="w-2 h-4 bg-foreground mt-1"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
