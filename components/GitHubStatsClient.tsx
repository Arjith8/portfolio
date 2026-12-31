"use client"
import { motion } from "framer-motion";
import { Star, Users, Folders } from "lucide-react";
import { GithubIcon as Github } from "@/components/icons";

interface GitHubStatsClientProps {
  repos: number;
  stars: number;
  followers: number;
  pinnedRepos: { name: string; html_url: string }[];
}

export default function GitHubStatsClient({ repos, stars, followers, pinnedRepos }: GitHubStatsClientProps) {
  const stats = [
    { label: "Repositories", value: repos.toString(), icon: Folders, color: "text-accent-primary" },
    { label: "Stars Earned", value: stars.toString(), icon: Star, color: "text-gold" },
    { label: "Followers", value: followers.toString(), icon: Users, color: "text-success" },
  ];

  return (
    <section className="py-24 relative bg-surface/10 border-y border-surface">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <Github className="w-8 h-8 text-foreground" />
          <h2 className="text-3xl font-bold">GitHub Activity</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-surface/30 border border-surface flex items-center justify-between"
            >
              <div>
                <div className="text-subtle text-sm mb-1">{stat.label}</div>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color} opacity-80`} />
            </motion.div>
          ))}
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-subtle">Recent Projects</h3>
          <div className="flex flex-wrap gap-4">
            {pinnedRepos.map(repo => (
              <a 
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-surface/20 hover:bg-surface/50 border border-surface rounded-lg text-foreground transition-all flex items-center gap-2 group"
              >
                <Folders className="w-4 h-4 text-muted group-hover:text-accent-secondary transition-colors" />
                {repo.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
