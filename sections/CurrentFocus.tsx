import fs from "fs";
import path from "path";
import { Target, ExternalLink } from "lucide-react";
import Link from "next/link";

type Status = "completed" | "pending" | "dropped" | "mixed";

interface Details {
  learnings?: string[];
  bug?: {
    issue: string;
    cause: string;
    fix: string;
  };
  breakdown?: {
    name: string;
    state: Status;
    note?: string;
  }[];
}

interface FocusItem {
  title: string;
  status: Status;
  link: string;
  summary: string;
  details?: Details;
}

const statusColors: Record<string, string> = {
  completed: "bg-pine shadow-[0_0_10px_rgba(49,116,143,0.5)]",
  pending: "bg-gold shadow-[0_0_10px_rgba(246,193,119,0.5)]",
  dropped: "bg-love shadow-[0_0_10px_rgba(235,111,146,0.5)]",
  mixed: "bg-gradient-to-br from-pine via-gold to-love shadow-[0_0_10px_rgba(246,193,119,0.5)]"
};

const statusDotColors: Record<string, string> = {
  completed: "bg-pine",
  pending: "bg-gold",
  dropped: "bg-love",
};

async function getFocusData(): Promise<FocusItem[]> {
  const focusDir = path.join(process.cwd(), "data", "focus", "ml");
  if (!fs.existsSync(focusDir)) return [];
  
  const files = fs.readdirSync(focusDir).filter(f => f.endsWith(".json"));
  
  const items: FocusItem[] = files.map(file => {
    const raw = fs.readFileSync(path.join(focusDir, file), "utf-8");
    return JSON.parse(raw) as FocusItem;
  });
  
  return items;
}

export default async function CurrentFocus() {
  const focusItems = await getFocusData();
  
  if (focusItems.length === 0) return null;

  return (
    <section className="py-32 border-t border-surface relative" id="focus">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-20">
          <div className="p-3 bg-surface/50 rounded-lg border border-surface">
            <Target className="w-6 h-6 text-foreground" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Current Focus</h2>
            <p className="text-subtle">What I'm learning, building, and debugging.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {focusItems.map((item, index) => (
            <div key={index} className="group relative">
              {/* Card */}
              <div className="p-6 h-full rounded-xl border border-surface bg-surface/10 hover:bg-surface/30 transition-all duration-300 flex flex-col justify-between relative overflow-visible cursor-default z-10 group-hover:z-20">
                
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    {/* Status Dot */}
                    <div className={`w-3.5 h-3.5 rounded-full ${statusColors[item.status]}`} />
                    <h3 className="font-bold text-xl text-foreground">{item.title}</h3>
                  </div>
                  <Link href={item.link} target="_blank" className="text-muted hover:text-foreground transition-colors p-1">
                    <ExternalLink className="w-5 h-5" />
                  </Link>
                </div>

                <p className="text-subtle text-sm leading-relaxed mb-2">
                  {item.summary}
                </p>

                {/* Hover Popover */}
                {item.details && (
                  <div className="absolute left-0 top-[105%] w-full md:w-[110%] md:-left-[5%] z-50 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <div className="p-6 bg-overlay border border-surface rounded-xl shadow-2xl space-y-6 relative">
                      <div className="absolute -top-2 left-8 w-4 h-4 bg-overlay border-t border-l border-surface rotate-45 hidden md:block"></div>
                      
                      <div className="relative z-10 space-y-6">
                        {item.details.learnings && item.details.learnings.length > 0 && (
                          <div className="space-y-4">
                            <div className="text-[10px] uppercase tracking-wider text-pine font-bold">Key Learnings</div>
                            <ul className="space-y-3 text-sm text-subtle">
                              {item.details.learnings.map((lrn, i) => (
                                <li key={i} className="flex gap-3">
                                  <span className="text-pine mt-0.5 shrink-0">▹</span>
                                  <span className="leading-relaxed">{lrn}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {item.details.bug && (
                          <div className="space-y-5 pt-4 border-t border-surface/50">
                            <div>
                              <div className="text-[10px] uppercase tracking-wider text-love font-bold mb-2">Bug Faced</div>
                              <div className="text-sm font-medium text-foreground">{item.details.bug.issue}</div>
                            </div>
                            <div className="p-4 bg-surface/30 rounded-xl border border-surface/50">
                              <div className="text-[10px] uppercase tracking-wider text-gold font-bold mb-2">Root Cause</div>
                              <div className="text-xs text-subtle font-mono leading-relaxed">{item.details.bug.cause}</div>
                            </div>
                            <div>
                              <div className="text-[10px] uppercase tracking-wider text-pine font-bold mb-2">The Fix</div>
                              <div className="text-sm text-subtle leading-relaxed">{item.details.bug.fix}</div>
                            </div>
                          </div>
                        )}

                        {item.details.breakdown && item.details.breakdown.length > 0 && (
                          <div className="space-y-4 pt-4 border-t border-surface/50">
                            <div className="text-[10px] uppercase tracking-wider text-gold font-bold">Sub-components Breakdown</div>
                            <div className="grid grid-cols-2 gap-3">
                              {item.details.breakdown.map((sub, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm">
                                  <div className={`w-2 h-2 rounded-full ${statusDotColors[sub.state] || 'bg-surface'}`} />
                                  <span className={sub.state === "dropped" ? "line-through text-muted" : "text-subtle"}>
                                    {sub.name}
                                  </span>
                                </div>
                              ))}
                            </div>
                            {item.details.breakdown.find(x => x.note) && (
                              <div className="mt-4 pt-4 border-t border-surface/50 text-xs text-muted leading-relaxed">
                                * {item.details.breakdown.find(x => x.note)?.note}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
