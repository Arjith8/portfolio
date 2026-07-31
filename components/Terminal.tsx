import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GitBranch } from "lucide-react";
import { motion } from "framer-motion";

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
  const code = `import torch

from utils.activations.relu import RELU
from utils.activations.sigmoid import sigmoid
from utils.loss_functions.bce import BCE
from utils.optimizer.base import Optimizer
from utils.plot import LossStep

class XORNet:
    def __init__(self,  input_dim: int = 2, hidden_layer_neurons: int = 1) -> None:
        assert hidden_layer_neurons > 0
        self.w: torch.Tensor = torch.randn(input_dim, hidden_layer_neurons, requires_grad=True)
        self.b: torch.Tensor = torch.randn(1, hidden_layer_neurons, requires_grad=True)
        self.hidden_layer_neurons: int = hidden_layer_neurons

        self.out_w: torch.Tensor = torch.randn(hidden_layer_neurons, 1, requires_grad=True)
        self.out_b: torch.Tensor = torch.randn(1, requires_grad=True)
        self.flag: bool = True

    def parameters(self):
        return [self.w, self.b, self.out_w, self.out_b]

    def train(self, x: torch.Tensor, y: torch.Tensor, optimizer: Optimizer, epochs: int = 1000, log_step:int = 100):
        loss_history: list[LossStep] = []
        for epoch in range(epochs):
            if self.flag:
                print("x", x)
                print("y", y)
                print("w", self.w)
                print("b", self.b)
            if epoch == 10:
                self.flag = False
            y_pred = self.forward(x)
            loss = self.error(y_pred, y)
            if not epoch % log_step:
                loss_history.append(LossStep(loss.item(), epoch))

            loss.backward()                         # pyright: ignore[reportUnusedCallResult, reportUnknownMemberType]
            with torch.no_grad():
                optimizer.step_zero_grad()
        return loss_history
    
    def error(self, y_pred: torch.Tensor, y: torch.Tensor):
        return BCE(y_pred = y_pred, y = y)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        z = self.activation(x @ self.w + self.b)
        h = sigmoid(z @ self.out_w + self.out_b)
        
        if self.flag:
            print("z", z)
            print("h", h)
        return h

    def activation(self, z: torch.Tensor):
        return RELU(z)`;

  const codeLines = code.split("\\n");
  const cursorLine = 22; // train method start

  return (
    <div className="flex flex-col h-full bg-background font-mono text-xs sm:text-sm absolute inset-0 z-20">
      <div className="flex-1 overflow-hidden relative">
        <motion.div 
          initial={{ y: 0 }}
          animate={{ y: -300 }}
          transition={{ duration: 6, ease: "linear" }}
          className="flex w-full absolute inset-x-0 top-0 p-2 pt-4"
        >
          {/* Line numbers gutter */}
          <div className="w-10 shrink-0 flex flex-col text-muted text-right pr-3 select-none leading-relaxed">
            {codeLines.map((_, i) => (
              <div key={i} className="flex justify-end w-full">
                <span className={i === cursorLine ? "text-gold font-bold" : ""}>
                  {i === cursorLine ? i + 1 : Math.abs(cursorLine - i)}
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
            <div className="absolute w-2.5 h-4 bg-overlay/50 border border-foreground animate-pulse" style={{ top: `calc(${cursorLine} * 1.625em + 0.2em)`, left: '4ch' }}></div>
          </div>
        </motion.div>
      </div>
      
      {/* Nvim Statusline */}
      <div className="h-6 bg-surface flex items-center justify-between text-[10px] sm:text-xs shrink-0 select-none relative z-30">
        <div className="flex items-center h-full">
          <div className="bg-rose text-background px-3 font-bold h-full flex items-center">NORMAL</div>
          <div className="w-3 h-full overflow-hidden flex items-center">
            <svg viewBox="0 0 10 10" className="h-full w-full text-rose fill-current" preserveAspectRatio="none"><polygon points="0,0 10,5 0,10"/></svg>
          </div>
          <div className="px-3 text-subtle flex items-center gap-1 h-full"><GitBranch className="w-3 h-3" /> main</div>
          
          <div className="px-2 text-love flex items-center gap-1 h-full font-bold">ⓧ 0</div>
          <div className="px-2 text-gold flex items-center gap-1 h-full font-bold">⚠ 1</div>
        </div>
        <div className="flex items-center h-full">
          <div className="px-3 text-gold flex items-center gap-1 h-full font-bold">linear_regression.main</div>
          <div className="w-3 h-full overflow-hidden flex items-center">
            <svg viewBox="0 0 10 10" className="h-full w-full text-rose fill-current" preserveAspectRatio="none"><polygon points="10,0 0,5 10,10"/></svg>
          </div>
          <div className="bg-rose text-background px-3 font-bold h-full flex items-center">{cursorLine + 1}:4</div>
        </div>
      </div>
    </div>
  );
}
