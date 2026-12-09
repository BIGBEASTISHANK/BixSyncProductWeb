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

        <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:leading-[1.1]">
          Peer-to-peer LAN file sync, without the cloud.
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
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

      {/* Right Column: Live LAN Sync Animation */}
      <div className="lg:col-span-6">
        <SyncAnimation />
      </div>
    </section>
  );
}
