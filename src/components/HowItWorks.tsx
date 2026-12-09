export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Run BixSync",
      description: (
        <>
          Zero setup. Automatically discovers other BixSync clients on your
          local IPv4 network via UDP broadcast on port{" "}
          <code className="rounded border border-zinc-800 bg-zinc-900 px-1 py-0.5 font-mono text-xs text-zinc-200">
            2637
          </code>
          .
        </>
      ),
    },
    {
      num: "02",
      title: "Drop files in ~/BixSync",
      description:
        "A local sync folder is created automatically in your HOME directory and watched recursively, ignoring temporary editor files.",
    },
    {
      num: "03",
      title: "Syncs peer-to-peer",
      description:
        "Creations, edits, and deletions sync directly device-to-device across your LAN with versioned manifest tracking via TCP, no cloud required.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="mt-28 border-t border-zinc-800 pt-16"
    >
      <div className="mb-12 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-orange-500">
            01 / Workflow
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            How it works
          </h2>
        </div>
        <p className="text-sm text-zinc-400">
          Up and running in seconds: no accounts, no config files.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.num}
            className="relative border-t-2 border-zinc-800 pt-6 transition-colors hover:border-orange-500/70"
          >
            <span className="font-mono text-3xl font-bold tracking-tight text-zinc-800 select-none">
              {step.num}
            </span>
            <h3 className="mt-3 text-lg font-semibold text-zinc-100">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
