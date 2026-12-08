"use client";

import { useState } from "react";

const comparisonRows = [
  {
    metric: "Total Elapsed Time (5,000 MiB)",
    bixsync: "35.312 s",
    syncthing: "146.954 s",
    delta: "4.16× faster",
  },
  {
    metric: "Aggregate Effective Throughput",
    bixsync: "141.59 MiB/s (1132.72 Mbit/s)",
    syncthing: "34.03 MiB/s (272.24 Mbit/s)",
    delta: "4.16× higher",
  },
  {
    metric: "Average Time Per 500 MiB File",
    bixsync: "3.5312 s",
    syncthing: "14.6954 s",
    delta: "~1/4 the time",
  },
  {
    metric: "Process RSS (Arch Sender)",
    bixsync: "2.97–3.11 MiB",
    syncthing: "33.62–35.81 MiB",
    delta: "~11× smaller",
  },
  {
    metric: "Process RSS (Fedora Receiver)",
    bixsync: "2.73–2.84 MiB",
    syncthing: "30.72–30.78 MiB",
    delta: "~11× smaller",
  },
  {
    metric: "Avg System CPU (Sender / Receiver)",
    bixsync: "6.20% / 3.57%",
    syncthing: "2.32% / 3.68%",
    delta: "Inconclusive*",
    status: "inconclusive" as const,
  },
  {
    metric: "SHA-256 Integrity Checks",
    bixsync: "10 / 10 passed",
    syncthing: "10 / 10 passed",
    delta: "0 errors (Tie)",
    status: "tie" as const,
  },
  {
    metric: "Peer Setup",
    bixsync: "Zero config (auto-discovery)",
    syncthing: "Manual device ID pairing",
    delta: "Instant LAN",
  },
];

const perFileTimes = [
  { file: 1, bixsync: "3.451", syncthing: "15.021" },
  { file: 2, bixsync: "3.412", syncthing: "13.727" },
  { file: 3, bixsync: "4.579", syncthing: "15.099" },
  { file: 4, bixsync: "2.820", syncthing: "14.327" },
  { file: 5, bixsync: "3.235", syncthing: "14.456" },
  { file: 6, bixsync: "3.149", syncthing: "15.463" },
  { file: 7, bixsync: "4.151", syncthing: "14.737" },
  { file: 8, bixsync: "3.582", syncthing: "14.807" },
  { file: 9, bixsync: "3.329", syncthing: "14.680" },
  { file: 10, bixsync: "3.604", syncthing: "14.637" },
];

export default function Benchmark() {
  const [showPerFile, setShowPerFile] = useState(false);

  return (
    <section
      id="benchmark"
      className="mt-24 border-t border-zinc-800/80 pt-14"
    >
      <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-orange-500">
            Technical Benchmark
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            BixSync vs. Syncthing
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          Syncthing is feature-rich, but requires manual peer pairing and
          carries heavier overhead. BixSync is built for instant, zero-setup LAN
          sync.
        </p>
      </div>

      {/* Headline Stat Cards */}
      <div className="grid divide-y divide-zinc-800/80 rounded-xl border border-zinc-800/80 bg-zinc-950/50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-6">
          <p className="font-mono text-xs text-zinc-500">Throughput</p>
          <p className="mt-2 font-mono text-3xl font-bold text-orange-500">
            4.16×
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            141.59 MiB/s vs. 34.03 MiB/s effective workload rate
          </p>
        </div>

        <div className="p-6">
          <p className="font-mono text-xs text-zinc-500">Memory Footprint</p>
          <p className="mt-2 font-mono text-3xl font-bold text-zinc-100">
            ~11×
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            2.73–3.11 MiB RSS vs. 30.72–35.81 MiB RSS
          </p>
        </div>

        <div className="p-6">
          <p className="font-mono text-xs text-zinc-500">Setup Time</p>
          <p className="mt-2 font-mono text-3xl font-bold text-zinc-100">
            0 config
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Install and run: no device IDs or manual pairing
          </p>
        </div>
      </div>

      {/* System Configuration & Workload Methodology */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            System &amp; Network Configuration
          </h3>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Sender OS</dt>
              <dd className="font-mono text-zinc-200">
                Arch Linux (192.168.1.10 • wlp128s20f3)
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Receiver OS</dt>
              <dd className="font-mono text-zinc-200">
                Fedora Linux (VirtualBox • 192.168.1.2)
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Virtual Network</dt>
              <dd className="font-mono text-zinc-200">
                Bridged Adapter (1000 Mbps virtual network)
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Wireless Link</dt>
              <dd className="font-mono text-zinc-200">
                5 GHz Wi-Fi 5 (802.11ac • 5180 MHz • -62 dBm)
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">PHY Signaling Rate</dt>
              <dd className="font-mono text-zinc-200">
                RX 585.0 Mbit/s • TX 526.6 Mbit/s
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Ping Latency (9/9)</dt>
              <dd className="font-mono text-zinc-200">
                0.284 / 0.532 / 0.730 ms (0% loss)
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Workload &amp; Benchmark Methodology
          </h3>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Total Workload</dt>
              <dd className="font-mono text-zinc-200">
                10 files × 500 MiB (5,000 MiB / ~4.88 GiB)
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">File Generation</dt>
              <dd className="font-mono text-zinc-200">
                Python os.urandom (4 MiB chunks, fsync + SHA-256)
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Stability Detection</dt>
              <dd className="font-mono text-zinc-200">
                0.2 s poll • 5 consecutive 500 MiB checks
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Integrity Check</dt>
              <dd className="font-mono text-zinc-200">
                Receiver SHA-256 vs. sender SHA-256
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Hardware Sampling</dt>
              <dd className="font-mono text-zinc-200">
                psutil every 0.5 s (5 s idle baseline)
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-500">Timing &amp; Reporting</dt>
              <dd className="font-mono text-zinc-200">
                End-to-end monotonic clock via HTTP POST :8765
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-800/80 bg-zinc-950/50">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-800/80 bg-zinc-900/50 font-mono text-xs text-zinc-400">
            <tr>
              <th className="px-5 py-3.5 font-medium">Metric</th>
              <th className="px-5 py-3.5 font-medium text-orange-400">
                BixSync
              </th>
              <th className="px-5 py-3.5 font-medium">Syncthing</th>
              <th className="hidden px-5 py-3.5 font-medium sm:table-cell">
                Delta
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {comparisonRows.map((row) => (
              <tr key={row.metric} className="hover:bg-zinc-900/30">
                <td className="px-5 py-3.5 text-zinc-300">{row.metric}</td>
                <td className="px-5 py-3.5 font-mono font-medium text-zinc-100">
                  {row.bixsync}
                </td>
                <td className="px-5 py-3.5 font-mono text-zinc-400">
                  {row.syncthing}
                </td>
                <td
                  className={`hidden px-5 py-3.5 font-mono text-xs sm:table-cell ${
                    row.status === "inconclusive"
                      ? "text-red-400"
                      : row.status === "tie"
                        ? "text-yellow-400"
                        : "text-emerald-400"
                  }`}
                >
                  {row.delta}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Per-File Breakdown Toggle */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowPerFile((prev) => !prev)}
          className="cursor-pointer font-mono text-xs text-orange-400 transition hover:text-orange-300"
        >
          {showPerFile
            ? "Hide per-file transfer times ↑"
            : "Show per-file transfer times (10 × 500 MiB) ↓"}
        </button>

        {showPerFile && (
          <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-800/80 bg-zinc-950/50">
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b border-zinc-800/80 bg-zinc-900/50 text-zinc-400">
                <tr>
                  <th className="px-4 py-2.5 font-medium">File #</th>
                  <th className="px-4 py-2.5 font-medium">Size</th>
                  <th className="px-4 py-2.5 font-medium text-orange-400">
                    BixSync (s)
                  </th>
                  <th className="px-4 py-2.5 font-medium">Syncthing (s)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {perFileTimes.map((row) => (
                  <tr key={row.file}>
                    <td className="px-4 py-2 text-zinc-400">{row.file}</td>
                    <td className="px-4 py-2 text-zinc-400">500 MiB</td>
                    <td className="px-4 py-2 text-zinc-100">{row.bixsync}</td>
                    <td className="px-4 py-2 text-zinc-400">{row.syncthing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Methodology & Limitations */}
      <p className="mt-4 font-mono text-xs leading-relaxed text-zinc-500">
        *Note: Results reflect a single one-way large-file run over 5 GHz Wi-Fi
        with a VirtualBox receiver; *CPU sampling methods were not fully
        equivalent across logs. Small-file, bidirectional, and conflict-recovery
        workloads are not yet benchmarked.
      </p>
    </section>
  );
}
