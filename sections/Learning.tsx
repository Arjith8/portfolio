"use client"
import { motion } from "framer-motion";
import learningData from "@/content/learning.json";
import { BookOpen, Trophy, Cpu, Server, Flame } from "lucide-react";

export default function Learning() {
  return (
    <section id="learning" className="py-24 relative bg-surface/5">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16"
        >
          Learning Dashboard
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Codeforces Stats */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-4 grid grid-cols-2 gap-4"
          >
            <div className="col-span-2 p-6 rounded-xl bg-surface/20 border border-surface flex flex-col justify-between">
              <div className="flex items-center gap-3 text-subtle mb-4">
                <Trophy className="w-5 h-5 text-accent-primary" />
                <span className="font-medium">Codeforces Rating</span>
              </div>
              <span className="text-5xl font-bold text-foreground">{learningData.codeforces.rating}</span>
            </div>
            
            <div className="p-6 rounded-xl bg-surface/20 border border-surface flex flex-col justify-between">
              <div className="text-subtle text-sm mb-2">Solved</div>
              <span className="text-3xl font-bold text-foreground">{learningData.codeforces.problemsSolved}</span>
            </div>
            
            <div className="p-6 rounded-xl bg-surface/20 border border-surface flex flex-col justify-between">
              <div className="flex items-center gap-2 text-subtle text-sm mb-2">
                <Flame className="w-4 h-4 text-[#eb6f92]" /> Streak
              </div>
              <span className="text-3xl font-bold text-foreground">{learningData.codeforces.streak}</span>
            </div>
          </motion.div>

          {/* Current Focus Cards */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="p-6 rounded-xl bg-surface/30 border border-surface">
              <div className="flex items-center gap-3 text-accent-primary mb-6">
                <Cpu className="w-6 h-6" />
                <h3 className="font-semibold text-lg">Machine Learning</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-subtle uppercase tracking-wider mb-1">Currently Implementing</div>
                  <div className="text-foreground font-medium">{learningData.currentFocus.machineLearning.topic}</div>
                </div>
                <div className="w-full bg-surface h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-accent-secondary h-full rounded-full" 
                    style={{ width: `${learningData.currentFocus.machineLearning.progress}%` }}
                  />
                </div>
                <div className="text-right text-xs text-muted">{learningData.currentFocus.machineLearning.progress}%</div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-surface/30 border border-surface">
              <div className="flex items-center gap-3 text-accent-secondary mb-6">
                <Server className="w-6 h-6" />
                <h3 className="font-semibold text-lg">Systems</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-subtle uppercase tracking-wider mb-1">Reading</div>
                  <div className="text-foreground font-medium">{learningData.currentFocus.systems.reading}</div>
                </div>
                <div className="w-full bg-surface h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-accent-primary h-full rounded-full" 
                    style={{ width: `${learningData.currentFocus.systems.progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-2 p-6 rounded-xl bg-surface/30 border border-surface flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-surface rounded-lg">
                  <BookOpen className="w-6 h-6 text-foreground" />
                </div>
                <div>
                  <div className="text-xs text-subtle uppercase tracking-wider mb-1">Linux OS</div>
                  <div className="text-foreground font-medium">{learningData.currentFocus.linux.reading}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-accent-primary">{learningData.currentFocus.linux.progress}%</div>
                <div className="text-xs text-muted">Complete</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
