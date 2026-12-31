import { Terminal, TerminalPrompt } from "@/components/Terminal";
import links from "@/content/links.json";

export default function HeroTerminal() {
  return (
    <Terminal className="rounded-xl" bodyClassName="p-5 leading-7" sessionName="rtl" tabs={["gshare.sv", "tb.sv", "zsh"]} activeTab="zsh">
      <TerminalPrompt directory="~/rtl/gshare" command="make test" />
      <p className="text-foreground/80">iverilog -g2012 -s tb -o sim gshare.sv tb.sv</p>
      <p className="text-foreground/80">vvp sim</p>
      <p className="text-pine dark:text-foam">PASS: 14 cycles</p>
      <div className="mt-5">
        <TerminalPrompt directory="~/rtl/gshare" command="cat progress.md" />
        <a className="text-foreground underline underline-offset-4" href={links.hdl}>HDLBits · 182/182 solved ↗</a>
        <p>Now learning Nios II assembly on ASMBits.</p>
      </div>
      <a className="mt-4 text-love" href="/arjith">Open interactive terminal →</a>
    </Terminal>
  );
}
