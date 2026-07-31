import fs from "fs";
import path from "path";
import { Briefcase, Building2, Calendar } from "lucide-react";

interface Achievement {
  summary: string;
  why: string;
  impact: string;
  quantified: string;
}

interface ExperienceData {
  company: string;
  location: string;
  role: string;
  startDate: string;
  endDate: string;
  achievements: Achievement[];
}

interface ExperienceFile {
  data: ExperienceData;
  fromDate: Date;
}

async function getExperiences(): Promise<ExperienceFile[]> {
  const dataDir = path.join(process.cwd(), "data", "experience");
  
  if (!fs.existsSync(dataDir)) {
    return [];
  }

  const files = fs.readdirSync(dataDir).filter(f => f.endsWith(".json"));
  
  const experiences: ExperienceFile[] = files.map(file => {
    const rawData = fs.readFileSync(path.join(dataDir, file), "utf-8");
    const data = JSON.parse(rawData) as ExperienceData;
    
    // Parse filename: dd-mm-yyyy_dd-mm-yyyy.json
    const nameWithoutExt = file.replace(".json", "");
    const parts = nameWithoutExt.split("_");
    let fromDate = new Date();
    
    if (parts.length >= 1) {
      const dateParts = parts[0].split("-");
      if (dateParts.length === 3) {
        fromDate = new Date(
          parseInt(dateParts[2]), 
          parseInt(dateParts[1]) - 1, 
          parseInt(dateParts[0])
        );
      }
    }
    
    return { data, fromDate };
  });

  // Sort descending by fromDate
  return experiences.sort((a, b) => b.fromDate.getTime() - a.fromDate.getTime());
}

export default async function Experience() {
  const experiences = await getExperiences();

  if (experiences.length === 0) return null;

  return (
    <section className="py-32 border-t border-surface relative" id="experience">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-20">
          <div className="p-3 bg-surface/50 rounded-lg border border-surface">
            <Briefcase className="w-6 h-6 text-foreground" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Experience</h2>
            <p className="text-subtle">My professional journey.</p>
          </div>
        </div>

        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-0">
              {/* Timeline Line (Mobile only) */}
              <div className="md:hidden absolute left-0 top-2 bottom-0 w-px bg-surface"></div>
              
              <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                {/* Left Side: Meta */}
                <div className="md:w-1/3 shrink-0 relative">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[37px] md:-right-[32.5px] md:left-auto top-2 w-3 h-3 rounded-full bg-accent-primary border-2 border-background ring-2 ring-surface z-10"></div>
                  
                  {/* Meta Content */}
                  <div className="sticky top-24">
                    <h3 className="font-bold text-2xl text-foreground mb-3">{exp.data.role}</h3>
                    <div className="flex items-center gap-2 text-subtle font-medium mb-3">
                      <Building2 className="w-4 h-4 text-muted" />
                      {exp.data.company} <span className="text-muted text-xs">•</span> {exp.data.location}
                    </div>
                    <div className="flex items-center gap-2 text-muted text-sm font-mono">
                      <Calendar className="w-4 h-4" />
                      {exp.data.startDate} — {exp.data.endDate}
                    </div>
                  </div>
                </div>

                {/* Right Side: Content */}
                <div className="md:w-2/3 md:border-l md:border-surface md:pl-16 pb-8">
                  <div className="space-y-2">
                    {exp.data.achievements.map((achievement, i) => (
                      <div key={i} className="group relative">
                        {/* Bullet Point */}
                        <div className="flex gap-4 items-start p-4 -ml-4 rounded-xl hover:bg-surface/30 transition-all cursor-default duration-300">
                          <span className="text-accent-primary mt-1 text-lg leading-none shrink-0">▹</span>
                          <span className="leading-relaxed text-subtle group-hover:text-foreground transition-colors">{achievement.summary}</span>
                        </div>
                        
                        {/* Hover Popover */}
                        <div className="absolute left-0 top-full mt-2 w-full md:w-[120%] md:-left-[10%] z-50 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                          <div className="p-6 bg-overlay border border-surface rounded-xl shadow-2xl space-y-5 relative">
                            {/* Triangle pointer */}
                            <div className="absolute -top-2 left-10 w-4 h-4 bg-overlay border-t border-l border-surface rotate-45 hidden md:block"></div>
                            
                            <div className="relative z-10 grid grid-cols-1 gap-5">
                              <div>
                                <div className="text-[10px] uppercase tracking-wider text-gold font-bold mb-2">The Challenge</div>
                                <div className="text-sm text-subtle leading-relaxed">{achievement.why}</div>
                              </div>
                              <div>
                                <div className="text-[10px] uppercase tracking-wider text-rose font-bold mb-2">The Solution</div>
                                <div className="text-sm text-subtle leading-relaxed">{achievement.impact}</div>
                              </div>
                              <div className="p-4 bg-surface/50 rounded-xl border border-surface">
                                <div className="text-[10px] uppercase tracking-wider text-pine font-bold mb-1">Quantified Result</div>
                                <div className="text-sm font-medium text-foreground">{achievement.quantified}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
