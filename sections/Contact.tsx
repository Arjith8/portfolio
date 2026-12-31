import links from "@/content/links.json";

export default function Contact() {
  return (
    <section className="block-section" id="contact">
      <h2>Contact</h2>
      <div className="flex flex-wrap gap-x-8 gap-y-4 font-mono">
        <a href={`mailto:${links.email}`}>{links.email}</a>
        <a href={links.github}>GitHub ↗</a>
        <a href={links.linkedin}>LinkedIn ↗</a>
        <a download href="/resume.pdf">Download résumé ↓</a>
      </div>
    </section>
  );
}
