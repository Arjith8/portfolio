import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GitBranch } from "lucide-react";

interface TerminalProps {
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  sessionName?: string;
  tabs?: string[];
  activeTab?: string;
}

export function Terminal({ 
  children, 
  className, 
  bodyClassName,
  sessionName = "personal_1",
  tabs = ["agy", "npm", "nvim", "zsh"],
  activeTab = "npm"
}: TerminalProps) {
  return (
    <div className={cn("bg-background border border-surface shadow-2xl overflow-hidden flex flex-col font-mono text-sm", className)}>
      {/* Terminal Header (tmux-like) */}
      <div className="h-8 bg-surface border-b border-overlay flex items-center justify-between px-2 text-[10px] sm:text-xs text-subtle shrink-0 select-none overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="bg-overlay px-2 py-0.5 rounded-sm text-foreground">[{sessionName}]</span>
          {tabs.map(tab => (
            <span key={tab} className={tab === activeTab ? "bg-overlay px-2 py-0.5 rounded-sm text-foreground" : ""}>{tab}</span>
          ))}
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

export function TerminalPrompt({ 
  children, 
  command, 
  directory = "~/dev/northpole/portfolio",
  branch = "main"
}: { 
  children?: ReactNode, 
  command?: string,
  directory?: string,
  branch?: string
}) {
  return (
    <div className="flex flex-col gap-1 mb-1">
      <div className="flex flex-wrap gap-2 text-subtle select-none items-center">
        <span className="text-pine">{directory}</span>
        <span className="text-love text-xs mt-0.5">🢖</span>
        {branch && (
          <span className="text-rose flex items-center gap-1">
            <GitBranch className="w-3 h-3" />
            {branch}
          </span>
        )}
      </div>
      <div className="flex gap-2">
        <span className="text-love select-none">🢖</span>
        {command !== undefined ? <span className="text-foreground">{command}</span> : children}
      </div>
    </div>
  );
}

export function NvimView() {
  const code = `for _ in range(int(input())):
    n = int(input())
    smallest_arr = []
    larger_arr = []
    for i in range(n):
        m = int(input())
        m_arr = list(map(int, input().split()))
        min_m_arr, min_m_arr_2 = min(m_arr[0], m_arr[1]), max(m_arr[0], m_arr[1])
        for j in m_arr:
            if j < min_m_arr:
                min_m_arr_2 = min_m_arr
                min_m_arr = j

        smallest_arr.append((min_m_arr, i))
        larger_arr.append((min_m_arr_2, i))

    larger_arr.sort(key=lambda x: x[0], reverse=True)
    smallest_arr.sort(key=lambda x: x[0])

    c = 0
    for i in range(n):
        larger_val, li = larger_arr[i]
        if 
        pass`;

  const codeLines = code.split("\\n");

  return (
    <div className="flex flex-col h-full bg-background font-mono text-xs sm:text-sm absolute inset-0 z-20">
      <div className="flex-1 overflow-hidden flex p-2 pt-4">
        {/* Line numbers gutter */}
        <div className="w-8 shrink-0 flex flex-col text-muted text-right pr-3 select-none leading-relaxed">
          {codeLines.map((_, i) => (
            <div key={i} className="flex justify-end w-full">
              <span className={i === 23 ? "text-gold font-bold" : ""}>
                {i === 23 ? "24" : Math.abs(23 - i)}
              </span>
            </div>
          ))}
        </div>
        {/* Code buffer */}
        <div className="flex-1 overflow-hidden relative">
          <pre className="text-subtle m-0 p-0 leading-relaxed overflow-hidden">
            <code className="block whitespace-pre">{code}</code>
          </pre>
          {/* Cursor */}
          <div className="absolute w-2.5 h-4 bg-overlay/50 border border-foreground animate-pulse" style={{ top: 'calc(23 * 1.625em + 0.2em)', left: '8.5ch' }}></div>
        </div>
      </div>
      
      {/* Nvim Statusline */}
      <div className="h-6 bg-surface flex items-center justify-between text-[10px] sm:text-xs shrink-0 select-none">
        <div className="flex items-center h-full">
          <div className="bg-rose text-background px-3 font-bold h-full flex items-center">NORMAL</div>
          <div className="w-3 h-full overflow-hidden flex items-center">
            <svg viewBox="0 0 10 10" className="h-full w-full text-rose fill-current" preserveAspectRatio="none"><polygon points="0,0 10,5 0,10"/></svg>
          </div>
          <div className="px-3 text-subtle flex items-center gap-1 h-full"><GitBranch className="w-3 h-3" /> main</div>
          
          <div className="px-2 text-love flex items-center gap-1 h-full font-bold">ⓧ 4</div>
          <div className="px-2 text-gold flex items-center gap-1 h-full font-bold">⚠ 10</div>
        </div>
        <div className="flex items-center h-full">
          <div className="px-3 text-gold flex items-center gap-1 h-full font-bold">python</div>
          <div className="w-3 h-full overflow-hidden flex items-center">
            <svg viewBox="0 0 10 10" className="h-full w-full text-rose fill-current" preserveAspectRatio="none"><polygon points="10,0 0,5 10,10"/></svg>
          </div>
          <div className="bg-rose text-background px-3 font-bold h-full flex items-center">24:1</div>
        </div>
      </div>
    </div>
  );
}
