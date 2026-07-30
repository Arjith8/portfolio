"use client"
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, TerminalPrompt } from "@/components/Terminal";

const terminalSequence = [
  { cmd: "python train.py", output: "Epoch 0\nLoss 0.89\n...\nEpoch 50\nLoss 0.17\n...\nEpoch 100\nLoss 0.02\n\nTraining Complete." },
  { cmd: "git commit -m \"Implement Momentum Optimizer\"", output: "[main 84b29c] Implement Momentum Optimizer\n 1 file changed, 14 insertions(+), 2 deletions(-)" },
  { cmd: "submit solution.cpp", output: "Compiling...\nRunning Test Case 1...\n...\nAccepted\nCodeforces #1342A" }
];

export default function HeroTerminal() {
  const [termIndex, setTermIndex] = useState(0);

  useEffect(() => {
    const termInterval = setInterval(() => {
      setTermIndex((prev) => (prev + 1) % terminalSequence.length);
    }, 5000);
    return () => clearInterval(termInterval);
  }, []);

  return (
    <Terminal className="h-80 rounded-xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={termIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col gap-1"
        >
          <TerminalPrompt command={terminalSequence[termIndex].cmd} />
          <div className="text-subtle whitespace-pre-wrap mt-1">
            {terminalSequence[termIndex].output}
          </div>
          <motion.div 
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="w-2 h-4 bg-foreground mt-1"
          />
        </motion.div>
      </AnimatePresence>
    </Terminal>
  );
}
