"use client"
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function NowPage() {
  return (
    <div className="min-h-screen py-32 bg-background relative">
      <div className="max-w-3xl mx-auto px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-subtle hover:text-foreground mb-12 transition-colors">
          <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
        </Link>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-foreground mb-8"
        >
          What I'm doing <span className="text-accent-primary font-mono italic text-4xl">now</span>
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="prose prose-invert prose-p:text-subtle prose-headings:text-foreground prose-a:text-accent-secondary max-w-none mb-16"
        >
          <p>
            This page shows exactly what I'm currently focused on. It was last updated recently.
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* Goals */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl font-semibold mb-3 border-b border-surface pb-2 text-foreground">Current Goal</h2>
              <p className="text-subtle text-lg">
                Implementing neural networks from scratch before relying on high-level libraries.
              </p>
            </div>
            
            <div>
              <h2 className="text-2xl font-semibold mb-3 border-b border-surface pb-2 text-foreground">Current Challenge</h2>
              <p className="text-subtle text-lg">
                Building my own autograd engine.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-semibold mb-3 border-b border-surface pb-2 text-foreground">Competitive Programming</h2>
                <p className="text-subtle">
                  Reach Specialist on Codeforces.
                </p>
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-3 border-b border-surface pb-2 text-foreground">Systems Goal</h2>
                <p className="text-subtle">
                  Learn distributed systems and observability.
                </p>
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold mb-3 border-b border-surface pb-2 text-foreground">Current Reading</h2>
              <ul className="list-disc pl-5 text-subtle space-y-2">
                <li>OSTEP (Operating Systems: Three Easy Pieces)</li>
                <li>Designing Data Intensive Applications</li>
              </ul>
            </div>
          </motion.div>

          {/* Roadmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-xl bg-surface/20 border border-surface mt-16"
          >
            <h2 className="text-2xl font-bold mb-6 text-accent-primary">Current ML Roadmap</h2>
            <div className="space-y-3">
              {[
                { name: "Linear Regression", status: "done" },
                { name: "Logistic Regression", status: "done" },
                { name: "XOR", status: "done" },
                { name: "Momentum", status: "done" },
                { name: "Autograd", status: "done" },
                { name: "CNN", status: "next" },
                { name: "Transformers", status: "next" },
                { name: "Diffusion", status: "next" },
                { name: "CUDA", status: "next" },
              ].map((item, i) => (
                <div key={item.name} className="flex items-center gap-3">
                  {item.status === "done" ? (
                    <CheckCircle2 className="w-5 h-5 text-success" />
                  ) : (
                    <ArrowRight className="w-5 h-5 text-muted" />
                  )}
                  <span className={`text-lg ${item.status === "done" ? "text-foreground line-through opacity-50" : "text-foreground font-medium"}`}>
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
