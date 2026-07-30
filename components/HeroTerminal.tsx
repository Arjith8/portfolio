"use client"
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, TerminalPrompt, NvimView } from "@/components/Terminal";

const terminalSequence = [
  { 
    type: "prompt",
    session: "cf", 
    tabs: ["nvim", "zsh"], 
    activeTab: "zsh",
    dir: "~/codeforces/1000/1342A-RoadToZero", 
    branch: "",
    cmd: "python3 submit.py", 
    output: "Compiling...\nRunning Test Case 1...\n...\nAccepted\nCodeforces #1342A"
  },
  { 
    type: "nvim",
    session: "ai-ml", 
    tabs: ["nvim", "python"], 
    activeTab: "nvim",
  },
  { 
    type: "prompt",
    session: "ai-ml", 
    tabs: ["nvim", "python"], 
    activeTab: "python",
    dir: "~/dev/northpole/theML-AIClan", 
    branch: "main",
    cmd: "uv run python -m linear_regression.main", 
    output: "Epoch 0\nLoss 0.89\n...\nEpoch 50\nLoss 0.17\n...\nEpoch 100\nLoss 0.02\n\nTraining Complete." 
  },
  { 
    type: "prompt",
    session: "portfolio", 
    tabs: ["pnpm", "nvim", "agy", "zsh"], 
    activeTab: "pnpm",
    dir: "~/dev/northpole/portfolio", 
    branch: "main",
    cmd: "pnpm dev", 
    output: "▲ Next.js 14.2.0 (Turbopack)\n- Local:        http://localhost:3000\n- Environments: .env\n\n ✓ Ready in 1250ms"
  }
];

export default function HeroTerminal() {
  const [termIndex, setTermIndex] = useState(0);

  useEffect(() => {
    const termInterval = setInterval(() => {
      setTermIndex((prev) => (prev + 1) % terminalSequence.length);
    }, 5000);
    return () => clearInterval(termInterval);
  }, []);

  const current = terminalSequence[termIndex];

  return (
    <Terminal 
      className="h-80 rounded-xl relative" 
      sessionName={current.session} 
      tabs={current.tabs} 
      activeTab={current.activeTab}
    >
      <AnimatePresence mode="wait">
        {current.type === "nvim" ? (
          <motion.div
            key="nvim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-20"
          >
            <NvimView />
          </motion.div>
        ) : (
          <motion.div
            key={termIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-1 p-2"
          >
            <TerminalPrompt 
              command={current.cmd} 
              directory={current.dir} 
              branch={current.branch} 
            />
            <div className="text-subtle whitespace-pre-wrap mt-1">
              {current.output}
            </div>
            <motion.div 
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-2 h-4 bg-foreground mt-1"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Terminal>
  );
}
