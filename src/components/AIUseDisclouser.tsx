"use client";

import { motion } from "motion/react";

export default function AIUseDisclouser() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mt-16"
    >
      <div className="rounded-2xl border border-[#f97316]/35 bg-gradient-to-r from-[#f97316]/10 via-slate-900/80 to-[#38bdf8]/10 p-6 shadow-lg shadow-[#f97316]/5 sm:p-7">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#f97316] shadow-[0_0_10px_#f97316]" />
          <h2 className="text-base font-bold tracking-wide text-white uppercase sm:text-lg">
            AI Use Declaration
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-700/70 bg-slate-900/75 p-4">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#38bdf8] uppercase">
              Website
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              AI-assisted tools were used to design and build this product
              website.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700/70 bg-slate-900/75 p-4">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#f97316] uppercase">
              BixSync Software
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              AI was used strictly for error analysis and debugging. The entire
              codebase was written by a human developer, with no AI-generated
              code copied or pasted.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
