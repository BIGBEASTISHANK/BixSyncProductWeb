"use client";

import { useState } from "react";

const comparisonRows = [
  {
    metric: "Total Elapsed Time (5,000 MiB)",
    bixsync: "35.312 s",
    syncthing: "146.954 s",
    delta: "4.16x faster",
  },
  {
    metric: "Aggregate Effective Workload Rate",
    bixsync: "141.59 MiB/s (~1,187.7 Mbps)",
    syncthing: "34.03 MiB/s (~285.5 Mbps)",
    delta: "4.16x higher",
  },
  {
    metric: "Average Time Per 500 MiB File",
    bixsync: "3.5312 s",
    syncthing: "14.6954 s",
    delta: "~1/4 the time",
  },
  {
    metric: "Process RSS (Arch Sender)",
    bixsync: "2.97-3.11 MiB",
    syncthing: "33.62-35.81 MiB",
    delta: "~11x smaller",
  },
  {
    metric: "Process RSS (Fedora Receiver)",
    bixsync: "2.73-2.84 MiB",
    syncthing: "30.72-30.78 MiB",
    delta: "~11x smaller",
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
      className="mt-20 border-t border-zinc-800 pt-12 sm:mt-28 sm:pt-16"
    >
      <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-orange-500">
            03 / Performance Benchmark
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            BixSync v2.30.11 Benchmark
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          10 consecutive 500 MiB file transfers (5,000 MiB total) from Arch Linux
          to a Fedora Linux VM over 5 GHz Wi-Fi, verified with SHA-256.
        </p>
      </div>

      {/* BixSync Headline Stat Cards */}
      <div className="grid divide-y divide-zinc-800/80 rounded-xl border border-zinc-800/80 bg-zinc-950/50 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="p-6">
          <p className="font-mono text-xs text-zinc-500">
            Avg Effective Workload Rate
          </p>
          <p className="mt-2 font-mono text-3xl font-bold text-orange-500">
            141.59
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            MiB/s effective rate (peak 177.33 MiB/s)
          </p>
        </div>

        <div className="p-6">
          <p className="font-mono text-xs text-zinc-500">Avg / Median Time</p>
          <p className="mt-2 font-mono text-3xl font-bold text-zinc-100">
            3.53 s
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Median 3.43 s • Fastest 2.82 s
          </p>
        </div>

        <div className="p-6">
          <p className="font-mono text-xs text-zinc-500">Process RSS</p>
          <p className="mt-2 font-mono text-3xl font-bold text-zinc-100">
            ~3.0 MiB
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            2.97-3.11 MiB sender • 2.73-2.84 MiB receiver
          </p>
        </div>

        <div className="p-6">
          <p className="font-mono text-xs text-zinc-500">SHA-256 Integrity</p>
          <p className="mt-2 font-mono text-3xl font-bold text-emerald-400">
            10 / 10
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            100% pass • Tests 1-5: 3.50 s vs 6-10: 3.56 s
          </p>
        </div>
      </div>

      <p className="mt-3 font-mono text-[11px] leading-relaxed text-zinc-500">
        Effective workload rate is calculated by dividing the total workload
        size by measured end-to-end completion time. It includes file
        generation, synchronization, receiver-side verification, and completion
        reporting; it is not a direct measurement of network throughput.
      </p>

      {/* System Configuration & Workload Methodology */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Network Configuration &amp; Diagnostics
          </h3>
          <dl className="mt-4 flex flex-1 flex-col justify-between gap-2.5 text-xs">
            <div className="flex flex-wrap justify-between gap-2 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Sender OS</dt>
              <dd className="font-mono text-zinc-200">
                Arch Linux (192.168.1.10 • wlp128s20f3)
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Receiver OS</dt>
              <dd className="font-mono text-zinc-200">
                Fedora Linux (VirtualBox • 192.168.1.2 • enp0s8)
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Wireless Link</dt>
              <dd className="font-mono text-zinc-200">
                5 GHz Wi-Fi 5 (802.11ac • 5180 MHz • -62 dBm)
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="text-zinc-500">Ping Latency (9/9)</dt>
              <dd className="font-mono text-zinc-200">
                0.284 / 0.532 / 0.730 ms (0% loss)
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Workload &amp; Benchmark Methodology
          </h3>
          <dl className="mt-4 flex flex-1 flex-col justify-between gap-2.5 text-xs">
            <div className="flex justify-between gap-4 border-b border-zinc-800/50 pb-2">
              <dt className="text-zinc-500">Total Workload</dt>
              <dd className="font-mono text-zinc-200">
                10 files x 500 MiB (5,000 MiB / ~4.88 GiB)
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

      {/* iperf3 Host-to-VM Diagnostics (Full Width) */}
      <div className="mt-6 rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6">
        <div className="flex flex-col justify-between gap-2 border-b border-zinc-800/80 pb-4 sm:flex-row sm:items-center">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            iperf3 Host-to-VM Diagnostics
          </h3>
          <span className="font-mono text-[11px] text-zinc-500">
            Host-to-VM measurements only • Not physical Wi-Fi throughput
          </span>
        </div>

        <div className="mt-5 grid items-stretch gap-6 lg:grid-cols-2">
          {/* iperf3 Test Results */}
          <dl className="flex flex-col justify-between gap-3 text-xs">
            <div className="flex flex-wrap justify-between gap-2 border-b border-zinc-800/50 pb-2.5">
              <dt className="text-zinc-500">Arch → Fedora (10 seconds)</dt>
              <dd className="text-right font-mono text-zinc-200">
                7.97 Gbits/sec{" "}
                <span className="block text-[10px] text-zinc-500">
                  9.28 GBytes • 63,013 retransmissions
                </span>
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b border-zinc-800/50 pb-2.5">
              <dt className="text-zinc-500">
                Arch → Fedora (reverse, 30 seconds)
              </dt>
              <dd className="text-right font-mono text-zinc-200">
                23.1 Gbits/sec{" "}
                <span className="block text-[10px] text-zinc-500">
                  80.8 GBytes • 0 retransmissions
                </span>
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="text-zinc-500">
                Arch → Fedora (4 parallel streams, 30 seconds)
              </dt>
              <dd className="text-right font-mono text-zinc-200">
                9.31 Gbits/sec{" "}
                <span className="block text-[10px] text-zinc-500">
                  32.5 GBytes • 288,775 retransmissions
                </span>
              </dd>
            </div>
          </dl>

          {/* Host Interface Counter Diagnostic */}
          <div className="rounded-lg border border-zinc-800/70 bg-zinc-900/40 p-4 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-zinc-300">
                wlp128s20f3 Counters (10s iperf3 test)
              </span>
              <span className="font-mono text-[10px] text-zinc-400">
                Total: +137,281 bytes
              </span>
            </div>
            <div className="mt-2.5 overflow-x-auto">
              <table className="w-full text-left font-mono text-[10px]">
                <thead className="border-b border-zinc-800/70 text-zinc-500">
                  <tr>
                    <th className="pb-1.5 font-medium">Counter</th>
                    <th className="pb-1.5 font-medium">Before</th>
                    <th className="pb-1.5 font-medium">After</th>
                    <th className="pb-1.5 font-medium text-right">Diff</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/40 text-zinc-300">
                  <tr>
                    <td className="py-1.5 text-zinc-400">RX bytes</td>
                    <td className="py-1.5">1,772,397,150</td>
                    <td className="py-1.5">1,772,444,960</td>
                    <td className="py-1.5 text-right text-zinc-200">
                      +47,810 bytes
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1.5 text-zinc-400">TX bytes</td>
                    <td className="py-1.5">1,123,127,289</td>
                    <td className="py-1.5">1,123,216,760</td>
                    <td className="py-1.5 text-right text-zinc-200">
                      +89,471 bytes
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-zinc-400">
              The host Wi-Fi interface counters showed only a small increase
              during the iperf3 test, despite the client reporting 9.28 GBytes
              transferred. This indicates that the measured host-to-VM traffic
              was not reflected as ordinary traffic on the host Wi-Fi interface.
              The exact packet path has not been conclusively established.
            </p>
          </div>
        </div>
      </div>

      {/* Step-by-Step Benchmark Pipeline */}
      <div className="mt-6 rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6">
        <div className="flex flex-col justify-between gap-2 border-b border-zinc-800/80 pb-4 sm:flex-row sm:items-center">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Benchmark Execution Flow (Per File)
          </h3>
          <span className="font-mono text-[11px] text-zinc-500">
            Synchronized via HTTP POST :8765/report
          </span>
        </div>

        <div className="relative mt-6 space-y-4">
          {[
            {
              step: "1",
              actor: "Sender",
              text: (
                <>
                  Gets hardware baseline using{" "}
                  <code className="rounded border border-zinc-800 bg-zinc-900 px-1 py-0.5 font-mono text-[11px] text-zinc-200">
                    psutil
                  </code>{" "}
                  with the running software&apos;s{" "}
                  <code className="rounded border border-zinc-800 bg-zinc-900 px-1 py-0.5 font-mono text-[11px] text-zinc-200">
                    PID
                  </code>
                  .
                </>
              ),
            },
            {
              step: "2",
              actor: "Sender",
              text: "Starts the timer.",
            },
            {
              step: "3",
              actor: "Sender",
              text: (
                <>
                  Creates a 500 MiB file using Linux{" "}
                  <code className="rounded border border-zinc-800 bg-zinc-900 px-1 py-0.5 font-mono text-[11px] text-zinc-200">
                    urandom
                  </code>{" "}
                  and generates its{" "}
                  <code className="rounded border border-zinc-800 bg-zinc-900 px-1 py-0.5 font-mono text-[11px] text-zinc-200">
                    sha256sum
                  </code>
                  .
                </>
              ),
            },
            {
              step: "4",
              actor: "Sender",
              text: "As the file is completed, starts monitoring hardware usage of the software to capture RAM usage.",
            },
            {
              step: "5",
              actor: "Receiver",
              text: (
                <>
                  Receives the file and waits for it to be written completely by
                  checking for a stable size using a poll interval.
                </>
              ),
              note: "Sender and receiver are synced with numbered filenames, so the receiver already knows which file to check for in the current iteration.",
            },
            {
              step: "6",
              actor: "Receiver",
              text: (
                <>
                  Gathers data such as{" "}
                  <code className="rounded border border-zinc-800 bg-zinc-900 px-1 py-0.5 font-mono text-[11px] text-zinc-200">
                    sha256sum
                  </code>{" "}
                  hash and hardware baselines, and sends it to the sender&apos;s API.
                </>
              ),
            },
            {
              step: "7",
              actor: "Sender",
              text: "Receives the receiver's report, stops the timer, checks the hash, outputs all metrics, saves the result as JSON, and repeats.",
            },
          ].map((item, idx, arr) => (
            <div key={item.step} className="relative flex gap-4 pl-10">
              {idx < arr.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-8 -bottom-4 left-[15px] w-px bg-zinc-800"
                />
              )}
              <span
                className={`absolute left-0 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold ${item.actor === "Sender"
                  ? "border-orange-500/40 bg-zinc-950 text-orange-400"
                  : "border-zinc-700 bg-zinc-950 text-zinc-300"
                  }`}
              >
                {item.step}
              </span>

              <div className="flex-1 rounded-lg border border-zinc-800/70 bg-zinc-900/30 px-4 py-3 text-xs">
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${item.actor === "Sender"
                      ? "text-orange-400"
                      : "text-zinc-400"
                      }`}
                  >
                    {item.actor}
                  </span>
                </div>
                <p className="mt-1 leading-relaxed text-zinc-300">{item.text}</p>
                {item.note && (
                  <p className="mt-2 border-l-2 border-zinc-700 pl-2.5 text-[11px] leading-relaxed text-zinc-500">
                    Note: {item.note}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reference Comparison: BixSync vs. Syncthing */}
      <div className="mt-16 border-t border-zinc-800/80 pt-12">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Reference Comparison
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
              BixSync v2.30.11 vs. Syncthing v2.1.7
            </h3>
          </div>
          <p className="max-w-xl text-sm text-zinc-400">
            Both software were tested with the same process as mentioned in
            Benchmark Execution Flow (Per File) with the exact same hardware and
            network configuration.
          </p>
        </div>
      </div>

      {/* Visual Benchmark Charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Effective Workload Rate & Memory Bars */}
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            Effective Workload Rate &amp; Memory Comparison
          </h3>

          <div className="mt-5 space-y-6">
            {/* Effective Workload Rate */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  Aggregate Effective Workload Rate (higher is better)
                </span>
                <span className="font-mono text-orange-400">4.16x faster</span>
              </div>
              <div className="mt-2.5 space-y-2">
                <div>
                  <div className="mb-1 flex justify-between font-mono text-[11px]">
                    <span className="text-zinc-200">BixSync</span>
                    <span className="text-zinc-200">141.59 MiB/s</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded bg-zinc-900">
                    <div
                      className="h-full rounded bg-orange-500"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between font-mono text-[11px]">
                    <span className="text-zinc-400">Syncthing</span>
                    <span className="text-zinc-400">34.03 MiB/s</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded bg-zinc-900">
                    <div
                      className="h-full rounded bg-zinc-600"
                      style={{ width: "24%" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Memory */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  Sender Process RSS (lower is better)
                </span>
                <span className="font-mono text-emerald-400">~11x smaller</span>
              </div>
              <div className="mt-2.5 space-y-2">
                <div>
                  <div className="mb-1 flex justify-between font-mono text-[11px]">
                    <span className="text-zinc-200">BixSync</span>
                    <span className="text-zinc-200">2.97-3.11 MiB</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded bg-zinc-900">
                    <div
                      className="h-full rounded bg-orange-500"
                      style={{ width: "8.7%" }}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between font-mono text-[11px]">
                    <span className="text-zinc-400">Syncthing</span>
                    <span className="text-zinc-400">33.62-35.81 MiB</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded bg-zinc-900">
                    <div
                      className="h-full rounded bg-zinc-600"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Per-File Transfer Time Chart */}
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Per-File Transfer Time (10 x 500 MiB)
            </h3>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <span className="flex items-center gap-1.5 text-zinc-200">
                <span className="h-2 w-2 rounded-sm bg-orange-500" />
                BixSync
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <span className="h-2 w-2 rounded-sm bg-zinc-600" />
                Syncthing
              </span>
            </div>
          </div>

          <div className="mt-5 flex h-44 items-end gap-2 border-b border-zinc-800/80 pb-2">
            {perFileTimes.map((item) => {
              const bixPct = (parseFloat(item.bixsync) / 16) * 100;
              const syncPct = (parseFloat(item.syncthing) / 16) * 100;
              return (
                <div
                  key={item.file}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                  title={`File ${item.file}: BixSync ${item.bixsync}s vs Syncthing ${item.syncthing}s`}
                >
                  <div className="flex h-full w-full items-end justify-center gap-1">
                    <div
                      className="w-2.5 rounded-t bg-orange-500 transition-all"
                      style={{ height: `${bixPct}%` }}
                    />
                    <div
                      className="w-2.5 rounded-t bg-zinc-600 transition-all"
                      style={{ height: `${syncPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex justify-between px-1 font-mono text-[10px] text-zinc-500">
            {perFileTimes.map((item) => (
              <span key={item.file} className="flex-1 text-center">
                F{item.file}
              </span>
            ))}
          </div>
          <p className="mt-2 font-mono text-[11px] text-zinc-500">
            Lower is better (seconds, max scale 16 s). Hover bars for exact
            timings.
          </p>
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
                  className={`hidden px-5 py-3.5 font-mono text-xs sm:table-cell ${row.status === "inconclusive"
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
            : "Show per-file transfer times (10 x 500 MiB) ↓"}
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
        *Note: Results reflect a single large-file run over 5 GHz Wi-Fi with a
        VirtualBox receiver; *CPU sampling methods were not fully equivalent
        across logs.
      </p>

      {/* BixSync vs. Syncthing: Niche & Architecture Difference */}
      <div className="mt-12 border-t border-zinc-800/80 pt-10">
        <p className="font-mono text-xs uppercase tracking-wider text-orange-500">
          Different Niches
        </p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
          BixSync vs. Syncthing
        </h3>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-orange-500/30 bg-zinc-950/60 p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-orange-400">
                BixSync
              </span>
              <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 font-mono text-[11px] text-orange-400">
                LAN-First
              </span>
            </div>
            <h4 className="mt-3 text-lg font-semibold text-zinc-100">
              Optimized for LAN speed, minimal memory, zero-config
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Built for fast local-network transfers without setup overhead.
              Peers discover each other automatically and sync immediately with
              a ~3 MiB memory footprint.
            </p>
            <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4 text-sm text-zinc-300">
              <li className="flex items-center gap-2">
                <span className="text-orange-400">•</span>
                141.59 MiB/s effective workload rate (4.16x faster in LAN test)
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-400">•</span>
                ~2.7-3.1 MiB RSS memory usage (~11x smaller)
              </li>
              <li className="flex items-center gap-2">
                <span className="text-orange-400">•</span>
                Zero-config auto-discovery on local networks
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Syncthing
              </span>
              <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                Feature-Rich
              </span>
            </div>
            <h4 className="mt-3 text-lg font-semibold text-zinc-100">
              Granular control, encryption, cross-platform
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Designed as a full-featured, general-purpose sync engine across
              untrusted networks with extensive configuration and security
              controls.
            </p>
            <ul className="mt-4 space-y-2 border-t border-zinc-800/80 pt-4 text-sm text-zinc-400">
              <li className="flex items-center gap-2">
                <span className="text-zinc-500">•</span>
                Granular per-folder &amp; per-device user controls
              </li>
              <li className="flex items-center gap-2">
                <span className="text-zinc-500">•</span>
                End-to-end encryption &amp; relay support over WAN
              </li>
              <li className="flex items-center gap-2">
                <span className="text-zinc-500">•</span>
                Broad cross-platform support (desktop, mobile, NAS)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
