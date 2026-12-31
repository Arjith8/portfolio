import links from "@/content/links.json";

export default function CurrentFocus() {
  return (
    <section className="block-section" id="learning">
      <h2>Learning Journal</h2>
      <div className="space-y-7">
        <div>
          <h3>Nios II assembly</h3>
          <p>I’m working through ASMBits and comparing instruction counts for different ways to write the same loop.</p>
        </div>
        <div>
          <h3>OS and CPU internals</h3>
          <p>I’m following what happens when the CPU switches tasks, from the scheduler’s choice to the registers the kernel saves and restores.</p>
        </div>
        <div>
          <h3>Branch prediction</h3>
          <p>In my gshare simulation, two younger predictions pushed the history register to 7. Restoring the saved history and shifting in the actual outcome brought it back to 2 in one cycle.</p>
          <a href={links.hdl}>HDLBits · 182/182 solved ↗</a>
        </div>
      </div>
    </section>
  );
}
