export default function TechStack() {
  const skills = {
    "Digital design": "Verilog, SystemVerilog, FSMs, Icarus Verilog, Nios II Assembly",
    "Systems": "C, C++, Rust, Tokio, Linux, Bash, SQLite",
    "Backend": "Python, Django, FastAPI, PostgreSQL, TypeScript",
    "Deployment & tracing": "Docker, GitHub Actions, Azure, AWS, GCP, OpenTelemetry",
  };
  return (
    <section className="block-section" id="skills">
      <h2>Skills</h2>
      <dl className="grid md:grid-cols-2 gap-8">
        {Object.entries(skills).map(([area, tools]) => (
          <div key={area}>
            <dt className="font-semibold mb-2 text-iris">{area}</dt>
            <dd>{tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
