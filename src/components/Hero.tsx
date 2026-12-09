import { FiDownload, FiGithub } from "react-icons/fi";
import SyncAnimation from "./SyncAnimation";

const REPO_URL = "https://github.com/BIGBEASTISHANK/BixSync";

export default function Hero() {
  return (
    <section className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
      {/* Left Column */}
      <div className="lg:col-span-6">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 font-mono text-xs text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
          <span>Rust 2024 • Local-First P2P Sync</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:leading-[1.1]">
          Peer-to-peer LAN file sync, without the cloud.
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg">
          A lightweight, peer-to-peer local network folder-based file
          synchronization tool written in Rust. BixSync automatically discovers
          other devices on the same LAN and keeps{" "}
          <code className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-sm text-zinc-200">
            ~/BixSync
          </code>{" "}
          in sync across all of them in real time.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#downloads"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#09090b]"
          >
            <FiDownload className="h-4 w-4" />
            Download BixSync
          </a>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900 hover:text-white focus:outline-none focus:ring-2 focus:ring-zinc-600 focus:ring-offset-2 focus:ring-offset-[#09090b]"
          >
            <FiGithub className="h-4 w-4" />
            View on GitHub
          </a>
        </div>

        {/* Technical Spec Strip */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-zinc-800/80 pt-5 font-mono text-xs text-zinc-500">
          <span>Single Native Executable</span>
          <span>•</span>
          <span>Manifest Tracking</span>
          <span>•</span>
          <span>GPLv3</span>
        </div>
      </div>

      {/* Right Column: Realistic Terminal Session */}
      <div className="lg:col-span-6">
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl">
          {/* Terminal Titlebar */}
          <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/60 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            </div>
            <span className="font-mono text-xs text-zinc-500">
              bixsync • ~/BixSync
            </span>
            <span className="font-mono text-[11px] text-emerald-500">
              ● live
            </span>
          </div>

          {/* Terminal Output */}
          <div className="space-y-2 break-words p-4 font-mono text-[11px] leading-relaxed text-zinc-300 sm:p-5 sm:text-[13px]">
            <div>
              <span className="text-orange-500">$</span>{" "}
              <span className="text-zinc-100">bixsync</span>
            </div>
            <div className="text-zinc-500">
              [init] watching ~/BixSync (recursive, ignoring temp files)
            </div>
            <div className="text-zinc-500">
              [udp] broadcasting presence on 0.0.0.0:2637
            </div>
            <div className="pt-1 text-emerald-400">
              [peer] discovered 192.168.1.42 (ubuntu-dev.local)
            </div>
            <div className="text-emerald-400">
              [peer] discovered 192.168.1.87 (thinkpad-arch.local)
            </div>
            <div className="pt-1 text-zinc-300">
              <span className="text-sky-400">[sync]</span>{" "}
              design-assets/logo.svg{" "}
              <span className="text-zinc-500">→ 2 peers (14.2 KB, 3ms)</span>
            </div>
            <div className="text-zinc-300">
              <span className="text-sky-400">[sync]</span>{" "}
              notes/architecture.md{" "}
              <span className="text-zinc-500">← 192.168.1.42 (v4, 2ms)</span>
            </div>
            <div className="pt-1 text-zinc-500">
              [manifest] state converged • 0 conflicts
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: Full-Width Live LAN Sync Animation */}
      <div className="lg:col-span-12">
        <SyncAnimation />
      </div>
    </section>
  );
}
