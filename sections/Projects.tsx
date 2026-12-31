import Image from "next/image";
import links from "@/content/links.json";
import projects from "@/content/projects.json";
import trace from "@/public/evidence/trace.json";

function DesignNotes() {
  return (
    <div className="grid lg:grid-cols-2 gap-5 mt-7">
      <figure className="lab">
        <h4>gshare branch predictor</h4>
        <p>The low seven PC bits and seven history bits select a 2-bit saturating counter. On a miss, the predictor restores the saved history and appends the actual outcome.</p>
        <div className="diagram" aria-label="Prediction datapath">
          <span>PC ⊕ history</span> → <span>128 × 2 PHT</span> → <span>MSB</span>
        </div>
        <Image src="/evidence/gshare.svg" width={1050} height={268} alt="Gshare waveform showing history advancing from 01 to 03 to 07, then recovering to 02 on cycle six" />
        <figcaption>Cycle 6 · The branch resolves as taken = 0. History rolls back from 07 to 02.</figcaption>
      </figure>
      <figure className="lab">
        <h4>UART receiver FSM</h4>
        <p>The receiver samples eight bits, least significant first. A low stop bit sends the state machine into a wait state until the line returns high.</p>
        <div className="diagram" aria-label="Valid frame state transitions">
          <span>Idle</span> → <span>8 data bits</span> → <span>Stop</span> → <span>Idle</span>
        </div>
        <Image src="/evidence/uart.svg" width={1050} height={184} alt="UART simulation of byte A5, with valid high for one cycle after the stop bit" />
        <figcaption>Cycle 10 · The high stop bit validates byte 0xA5 for one clock.</figcaption>
        <a href="/evidence/uart.sv" download>UART RTL and testbench ↓</a>
      </figure>
    </div>
  );
}

function BackendTrace() {
  const request = trace.find(span => span.attributes["http.method"] === "GET");
  if (!request) return null;

  return (
    <figure className="lab mt-5">
      <h4>Deployment and trace pipeline</h4>
      <div className="diagram">
        <span>GitHub Actions</span> → <span>Docker Hub</span> → <span>Azure Container Apps</span>
      </div>
      <div className="diagram">
        <span>Django</span> → <span>OTLP</span> → <span>Alloy</span> → <span>Tempo</span>
      </div>
      <figcaption className="break-all">
        Local Django test client · GET / · HTTP {request.attributes["http.status_code"]} · {request.duration_ms} ms view span
        <br />Trace {request.context.trace_id.slice(2)}
      </figcaption>
    </figure>
  );
}

export default function Projects() {
  return (
    <section className="block-section" id="projects">
      <h2>Featured Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map(project => (
          <article key={project.title} className={`project ${project.wide ? "md:col-span-2" : ""}`}>
            <h3>{project.title}</h3>
            <p className="font-mono text-sm dark:text-foam text-pine my-3">{project.tech}</p>
            <p>{project.summary}</p>
            {project.benchmark && (
              <p className="mt-3">{project.benchmark}</p>
            )}
            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-5">
              {project.links.map(([label, key]) => (
                <a key={label} href={links[key as keyof typeof links] ?? key}>
                  {label} {key.endsWith(".zip") ? "↓" : "↗"}
                </a>
              ))}
            </div>
            {project.designNotes && <DesignNotes />}
            {project.trace && <BackendTrace />}
          </article>
        ))}
      </div>
    </section>
  );
}
