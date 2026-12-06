"use client";

import { motion } from "motion/react";
import { FiLock, FiRepeat, FiZap } from "react-icons/fi";

export default function WhyBixSync() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mt-20"
    >
      <div className="mb-8 text-center">
        <h2 className="font-display text-2xl tracking-wide text-white sm:text-3xl">
          Why BixSync
        </h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Built for speed, simplicity, and complete local privacy.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-900/35 p-5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#38bdf8]/10 text-[#38bdf8]">
            <FiRepeat className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              True Peer-to-Peer
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Direct device-to-device transfers with no central server
              bottleneck.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-900/35 p-5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f97316]/10 text-[#f97316]">
            <FiZap className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">Rust-Powered</h3>
            <p className="mt-1 text-sm text-slate-400">
              Built with Rust 2024 edition for fast, memory-safe, low-overhead
              syncing.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-xl border border-slate-800/80 bg-slate-900/35 p-5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
            <FiLock className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Versioned &amp; 100% Local
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Manifest-tracked updates prevent stale overwrites, and your files
              never leave your LAN.
            </p>
          </div>
        </div>
      </div>

      {/* Real-World Scenario Callout */}
      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-7">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#38bdf8] uppercase">
          Built for Fast Collaboration
        </p>
        <h3 className="mt-1.5 text-lg font-semibold text-white">
          At a hackathon? Skip the file-sharing hassle.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Normally, sharing assets with your team means juggling LocalSend,
          WhatsApp, Discord, Google Drive, or spending time setting up a local
          file server. With BixSync, there is zero setup—just run it, drop your
          files into{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-[#38bdf8]">
            ~/BixSync
          </code>
          , and they sync automatically with everyone on your LAN.
        </p>
      </div>
    </motion.section>
  );
}
