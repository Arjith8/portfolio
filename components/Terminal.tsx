import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GitBranch } from "lucide-react";

interface TerminalProps {
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Terminal({ children, className, bodyClassName }: TerminalProps) {
  return (
    <div className={cn("bg-background border border-surface shadow-2xl overflow-hidden flex flex-col font-mono text-sm", className)}>
      {/* Terminal Header (tmux-like) */}
      <div className="h-8 bg-surface border-b border-overlay flex items-center justify-between px-2 text-[10px] sm:text-xs text-subtle shrink-0 select-none">
        <div className="flex items-center gap-2">
          <span className="bg-overlay px-2 py-0.5 rounded-sm text-foreground">[personal_1]</span>
          <span>agy</span>
          <span className="bg-overlay px-2 py-0.5 rounded-sm text-foreground">npm</span>
          <span>nvim</span>
          <span>zsh</span>
        </div>
        <div className="flex items-center gap-2 hidden sm:flex">
          <span>☍ ❄ 26.7% ≡ 53.3% | Thu 11:17</span>
        </div>
      </div>
      {/* Terminal Body */}
      <div className={cn("flex-1 p-4 overflow-hidden flex flex-col relative", bodyClassName)}>
        {children}
      </div>
    </div>
  );
}

export function TerminalPrompt({ children, command }: { children?: ReactNode, command?: string }) {
  return (
    <div className="flex flex-col gap-1 mb-1">
      <div className="flex flex-wrap gap-2 text-subtle select-none items-center">
        <span className="text-pine">~/dev/northpole/portfolio</span>
        <span className="text-love text-xs mt-0.5">🢖</span>
        <span className="text-rose flex items-center gap-1">
          <GitBranch className="w-3 h-3" />
          main
        </span>
      </div>
      <div className="flex gap-2">
        <span className="text-love select-none">🢖</span>
        {command !== undefined ? <span className="text-foreground">{command}</span> : children}
      </div>
    </div>
  );
}
