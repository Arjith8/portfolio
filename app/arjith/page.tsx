"use client"
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Terminal, TerminalPrompt } from "@/components/Terminal";

export default function TerminalPage() {
  const [history, setHistory] = useState<{ cmd: string; out: React.ReactNode }[]>([
    { cmd: "whoami", out: "Arjith A R - Engineer on a journey." }
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    
    let output: React.ReactNode = "";

    switch (cmd) {
      case "help":
        output = "Available commands: help, skills, projects, x, roadmap, github, clear, whoami, cat philosophy.txt, neofetch";
        break;
      case "skills":
        output = "Python, Go, Rust, TypeScript, C++, PyTorch, Docker, Kubernetes, Next.js";
        break;
      case "projects":
        output = "1. TheML (Building NNs from scratch)\n2. Notario (Scalable Auth Backend)\n3. HRMS (Enterprise Tool)";
        break;
      case "x":
        output = "Opening X (Twitter)...";
        window.open("https://x.com/Arjith88", "_blank");
        break;
      case "roadmap":
        output = "Current Target: Manual Autograd -> CNN -> Transformers -> Diffusion -> CUDA";
        break;
      case "github":
        output = "Opening GitHub...";
        window.open("https://github.com/arjith", "_blank");
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "whoami":
        output = "Arjith A R - Engineer on a journey.";
        break;
      case "cat philosophy.txt":
        output = "\"I don't want to just use machine learning. I want to understand every equation well enough to build it from scratch.\"";
        break;
      case "neofetch":
        output = (
          <div className="flex gap-4">
            <pre className="text-accent-primary hidden sm:block">
{`       /\\
      /  \\
     /    \\
    /______\\
   /        \\
  /__________\\`}
            </pre>
            <div>
              <div><span className="text-accent-primary">OS</span>: Web OS</div>
              <div><span className="text-accent-primary">Kernel</span>: Next.js</div>
              <div><span className="text-accent-primary">Uptime</span>: Since birth</div>
              <div><span className="text-accent-primary">Packages</span>: npm (362)</div>
              <div><span className="text-accent-primary">Shell</span>: Bash</div>
              <div><span className="text-accent-primary">Theme</span>: Rosé Pine Moon</div>
              <div><span className="text-accent-primary">CPU</span>: Brain 1.0</div>
            </div>
          </div>
        );
        break;
      case "":
        break;
      default:
        output = `Command not found: ${cmd}. Type 'help' to see available commands.`;
    }

    if (cmd !== "") {
      setHistory(prev => [...prev, { cmd, out: output }]);
    }
    setInput("");
  };

  return (
    <div 
      className="min-h-screen bg-background flex flex-col"
      onClick={() => inputRef.current?.focus()}
    >
      <Terminal className="flex-1 rounded-none border-none shadow-none" bodyClassName="p-4 sm:p-8 overflow-y-auto">
        <div className="w-full max-w-4xl mx-auto flex flex-col min-h-full">
          <div className="mb-8">
            <h1 className="text-accent-primary font-bold text-xl mb-2">Welcome to Arjith's Terminal</h1>
            <p className="text-subtle">Type 'help' to see available commands.</p>
          </div>

          <div className="space-y-4">
            {history.map((h, i) => (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                key={i} 
                className="space-y-2"
              >
                <TerminalPrompt command={h.cmd} />
                <div className="text-subtle whitespace-pre-wrap">{h.out}</div>
              </motion.div>
            ))}

            <form onSubmit={handleCommand} className="mt-4">
              <TerminalPrompt>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-foreground"
                  autoFocus
                />
              </TerminalPrompt>
            </form>
            <div ref={bottomRef} />
          </div>
        </div>
      </Terminal>
    </div>
  );
}
