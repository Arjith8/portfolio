import { CodeforcesIcon } from "@/components/icons";
import { Activity } from "lucide-react";

async function getCodeforcesData() {
  try {
    const res = await fetch("https://codeforces.com/api/user.info?handles=arjith-x11", {
      next: { revalidate: 3600 },
    });
    
    if (!res.ok) {
      return null;
    }
    
    const data = await res.json();
    if (data.status === "OK" && data.result && data.result.length > 0) {
      return data.result[0];
    }
    return null;
  } catch (error) {
    return null;
  }
}

export default async function CodeforcesStats() {
  const cfData = await getCodeforcesData();

  if (!cfData) {
    return null;
  }

  return (
    <section className="py-24 border-t border-surface" id="codeforces">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 bg-surface/50 rounded-lg border border-surface">
            <CodeforcesIcon className="w-6 h-6 text-foreground" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Codeforces Profile</h2>
            <p className="text-subtle">Competitive programming stats.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-xl border border-surface bg-surface/20 flex flex-col items-start gap-4">
            <span className="text-sm font-medium text-subtle">Current Rating</span>
            <div className="text-4xl font-bold text-foreground">{cfData.rating || "N/A"}</div>
          </div>
          
          <div className="p-6 rounded-xl border border-surface bg-surface/20 flex flex-col items-start gap-4">
            <span className="text-sm font-medium text-subtle">Max Rating</span>
            <div className="text-4xl font-bold text-accent-primary">{cfData.maxRating || "N/A"}</div>
          </div>

          <div className="p-6 rounded-xl border border-surface bg-surface/20 flex flex-col items-start gap-4">
            <span className="text-sm font-medium text-subtle">Current Rank</span>
            <div className="text-2xl font-semibold text-accent-secondary capitalize">{cfData.rank || "N/A"}</div>
          </div>

          <div className="p-6 rounded-xl border border-surface bg-surface/20 flex flex-col items-start gap-4">
            <span className="text-sm font-medium text-subtle">Max Rank</span>
            <div className="text-2xl font-semibold text-rose capitalize">{cfData.maxRank || "N/A"}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
