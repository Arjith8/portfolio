import internship from "@/data/experience/01-10-2025_31-05-2026.json";
import volunteer from "@/data/experience/01-08-2024_30-09-2025.json";

const jobs = [internship, volunteer];

export default function Experience() {
  return (
    <section className="block-section" id="experience">
      <h2>Experience</h2>
      <div className="space-y-12">
        {jobs.map(job => (
          <article key={job.company} className="grid md:grid-cols-3 gap-4">
            <div>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
              <p className="font-mono text-sm dark:text-foam text-pine mt-2">{job.date}</p>
            </div>
            <ul className="md:col-span-2 list-disc pl-5 space-y-3 marker:text-iris">
              {job.highlights.map(point => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
