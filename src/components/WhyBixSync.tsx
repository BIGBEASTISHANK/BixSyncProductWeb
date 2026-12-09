export default function WhyBixSync() {
  const pillars = [
    {
      label: "Discovery",
      title: "Automatic Peer Discovery",
      description:
        "Broadcasts and listens on the local network to find other devices running BixSync with zero manual IP configuration.",
    },
    {
      label: "Watcher",
      title: "Real-Time File Watching",
      description:
        "Monitors your sync folder for file changes and propagates updates immediately across connected peers.",
    },
    {
      label: "Manifest",
      title: "Manifest Tracking",
      description:
        "Maintains a local manifest to keep track of synced files and prevent stale overwrites.",
    },
    {
      label: "Runtime",
      title: "Fast & Lightweight",
      description:
        "Built in Rust (edition 2024) with minimal dependencies and compiled to a single native executable.",
    },
  ];

  return (
    <section
      id="why-bixsync"
      className="mt-28 border-t border-zinc-800 pt-16"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-wider text-orange-500">
            02 / Architecture
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Built for speed and local privacy
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Designed for teams and developers who want instant LAN file
            synchronization without cloud accounts or manual server setup.
          </p>
        </div>

        <div className="divide-y divide-zinc-800/80 rounded-xl border border-zinc-800/80 bg-zinc-950/50 lg:col-span-8">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="grid gap-2 p-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-xs text-zinc-500 sm:col-span-3">
                {pillar.label}
              </span>
              <div className="sm:col-span-9">
                <h3 className="text-base font-semibold text-zinc-100">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-World Scenario Callout */}
      <div className="mt-8 rounded-r-xl border border-zinc-800/80 border-l-2 border-l-orange-500 bg-zinc-900/50 p-6 sm:p-7">
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
          Use Case • Hackathons &amp; Local Teams
        </p>
        <h3 className="mt-1.5 text-base font-semibold text-zinc-100">
          Skip the file-sharing hassle on local networks.
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">
          Normally, sharing assets with your team means juggling LocalSend,
          WhatsApp, Discord, Google Drive, or spinning up a local HTTP server.
          With BixSync, there is zero setup: run it, drop your files into{" "}
          <code className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-xs text-zinc-200">
            ~/BixSync
          </code>
          , and they sync automatically with everyone on your LAN.
        </p>
      </div>
    </section>
  );
}
