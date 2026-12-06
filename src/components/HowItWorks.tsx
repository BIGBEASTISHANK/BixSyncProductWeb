"use client";

import { motion } from "motion/react";

export default function HowItWorks() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mt-24"
    >
      <div className="mb-10 text-center">
        <h2 className="font-display text-2xl tracking-wide text-white sm:text-3xl">
          How It Works
        </h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Up and running in seconds-no accounts, no configuration files.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Step 1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700">
          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#38bdf8]/10 font-mono text-sm font-bold text-[#38bdf8] select-none">
            01
          </div>
          <h3 className="text-lg font-semibold text-white">1. Run BixSync</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Zero setup. Automatically discovers other BixSync clients on your
            local IPv4 network via UDP broadcast (port{" "}
            <code className="font-mono text-slate-300">2637</code>).
          </p>
        </div>

        {/* Step 2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700">
          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#f97316]/10 font-mono text-sm font-bold text-[#f97316] select-none">
            02
          </div>
          <h3 className="text-lg font-semibold text-white">
            2. Drop Files in{" "}
            <code className="font-mono text-[#38bdf8]">~/BixSync</code>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            A local sync folder is created automatically in your HOME directory
            and watched recursively, ignoring temporary editor files.
          </p>
        </div>

        {/* Step 3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700">
          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#38bdf8]/10 font-mono text-sm font-bold text-[#38bdf8] select-none">
            03
          </div>
          <h3 className="text-lg font-semibold text-white">
            3. Syncs Peer-to-Peer
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Creations, edits, and deletions sync directly device-to-device
            across your LAN with versioned manifest tracking-no cloud required.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
