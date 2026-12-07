"use client";

import { motion } from "motion/react";
import {
  FiDownload,
  FiFolder,
  FiGithub,
  FiMonitor,
  FiTerminal,
} from "react-icons/fi";
import { LuLaptop } from "react-icons/lu";

const REPO_URL = "https://github.com/BIGBEASTISHANK/BixSync";

export default function Hero() {
  return (
    <section className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
      {/* Left Column */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="lg:col-span-6"
      >
        {/* Logo + Wordmark */}
        <div className="mb-8 inline-flex items-center gap-3.5">
          <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-slate-700/70 bg-slate-900/90 shadow-lg shadow-orange-500/10">
            <img
              src="/BixSync.png"
              alt="BixSync Logo"
              className="h-full w-full object-cover select-none"
            />
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-display text-2xl tracking-wide text-white">
              BixSync
            </span>
            <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-orange-400 select-none">
              Rust • v2.30.11
            </span>
          </div>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
          Peer-to-Peer Folder based LAN File Sync,{" "}
          <span className="bg-gradient-to-r from-[#f97316] to-amber-400 bg-clip-text text-transparent">
            Powered by Rust.
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Zero-config LAN peer discovery over UDP and direct peer-to-peer folder
          syncing. Drop files into{" "}
          <code className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-sm text-[#38bdf8]">
            ~/BixSync
          </code>{" "}
          and creations, edits, and deletions sync across your local devices in
          real time-no cloud, no central server.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#downloads"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f97316] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#f97316]/25 transition hover:bg-[#ea580c] focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:ring-offset-2 focus:ring-offset-[#0b0f19] select-none"
          >
            <FiDownload className="h-4 w-4" />
            Download BixSync Now
          </a>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-[#0b0f19] select-none"
          >
            <FiGithub className="h-4 w-4" />
            View Source on GitHub
          </a>
        </div>
      </motion.div>

      {/* Right Column: Animated Direct P2P Mesh */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        className="lg:col-span-6"
      >
        <div className="relative rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4 shadow-2xl backdrop-blur-sm sm:p-5">
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#38bdf8]/5 via-transparent to-[#f97316]/5" />

          <div className="relative z-10 py-2">
            {/* Animated Mesh Lines (SVG only for lines) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <g
                stroke="#38bdf8"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="1"
                vectorEffect="non-scaling-stroke"
              >
                <line x1="22" y1="22" x2="78" y2="22" className="animate-mesh-line" />
                <line x1="22" y1="78" x2="78" y2="78" className="animate-mesh-line-reverse" />
                <line x1="22" y1="22" x2="22" y2="78" className="animate-mesh-line" />
                <line x1="78" y1="22" x2="78" y2="78" className="animate-mesh-line-reverse" />
                <line x1="22" y1="22" x2="78" y2="78" className="animate-mesh-line" />
                <line x1="78" y1="22" x2="22" y2="78" className="animate-mesh-line-reverse" />
              </g>
            </svg>

            {/* Center LAN P2P Badge */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 select-none">
              <div className="flex items-center gap-1.5 rounded-full border border-[#38bdf8]/45 bg-[#0f172a] px-3 py-1 shadow-lg shadow-[#38bdf8]/10">
                <span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_8px_#38bdf8]" />
                <span className="font-mono text-[11px] font-semibold tracking-wide text-slate-200">
                  LAN P2P
                </span>
              </div>
            </div>

            {/* 4 Device Nodes */}
            <div className="relative z-10 grid grid-cols-2 gap-x-12 gap-y-20 sm:gap-x-20 sm:gap-y-24">
              {[
                { name: "Arch Laptop", Icon: LuLaptop, accent: "text-slate-200" },
                { name: "Ubuntu PC", Icon: FiMonitor, accent: "text-slate-200" },
                { name: "NixOS PC", Icon: FiTerminal, accent: "text-[#38bdf8]" },
                { name: "Fedora Laptop", Icon: LuLaptop, accent: "text-slate-200" },
              ].map(({ name, Icon, accent }, idx) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.25 + idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="mx-auto flex w-full max-w-[136px] flex-col items-center rounded-xl border border-slate-700/80 bg-[#111827] px-2.5 py-2.5 shadow-lg transition-colors hover:border-slate-600"
                >
                  <Icon className={`h-6 w-6 ${accent}`} />
                  <span className="mt-1.5 text-xs font-semibold text-slate-100">
                    {name}
                  </span>
                  <div className="mt-2 inline-flex items-center gap-1 rounded border border-[#f97316]/45 bg-slate-800/90 px-2 py-0.5">
                    <FiFolder className="h-3 w-3 text-[#f97316]" />
                    <span className="font-mono text-[10px] text-slate-300">
                      BixSync
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <p className="mt-4 text-center font-mono text-xs tracking-wide text-slate-400">
            Direct P2P Mesh • No Central Server
          </p>
        </div>
      </motion.div>
    </section>
  );
}
