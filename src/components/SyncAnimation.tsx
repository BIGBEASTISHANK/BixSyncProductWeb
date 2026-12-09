"use client";

import { useEffect, useState } from "react";
import { FiFileText, FiMonitor, FiCheck, FiFolder, FiWifi } from "react-icons/fi";
import { LuLaptop } from "react-icons/lu";

type Step =
  | "idle"
  | "create-laptop"
  | "sync-to-pc"
  | "pc-received"
  | "edit-pc"
  | "sync-to-laptop"
  | "synced";

const STEPS: { id: Step; label: string; duration: number }[] = [
  { id: "idle", label: "Peers connected on LAN", duration: 1400 },
  { id: "create-laptop", label: "Created notes.txt on Laptop", duration: 1600 },
  { id: "sync-to-pc", label: "Syncing notes.txt → Desktop PC", duration: 1200 },
  { id: "pc-received", label: "notes.txt received on Desktop PC", duration: 1400 },
  { id: "edit-pc", label: "Edited & saved notes.txt on PC", duration: 1800 },
  {
    id: "sync-to-laptop",
    label: "Syncing changes → Laptop",
    duration: 1200,
  },
  { id: "synced", label: "Both devices in sync", duration: 2200 },
];

export default function SyncAnimation() {
  const [stepIndex, setStepIndex] = useState(0);
  const step = STEPS[stepIndex].id;

  useEffect(() => {
    const timer = setTimeout(() => {
      setStepIndex((prev) => (prev + 1) % STEPS.length);
    }, STEPS[stepIndex].duration);
    return () => clearTimeout(timer);
  }, [stepIndex]);

  const laptopHasFile = step !== "idle";
  const pcHasFile =
    step === "pc-received" ||
    step === "edit-pc" ||
    step === "sync-to-laptop" ||
    step === "synced";
  const pcEdited =
    step === "edit-pc" || step === "sync-to-laptop" || step === "synced";
  const laptopEdited = step === "synced";

  const syncingRight = step === "sync-to-pc";
  const syncingLeft = step === "sync-to-laptop";

  return (
    <div className="select-none overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-950 shadow-[0_20px_70px_-15px_rgba(249,115,22,0.18)] ring-1 ring-white/5">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/70 px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
          <span>~/BixSync • Live LAN Sync</span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="hidden rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block">
            ~2ms LAN • 0% Cloud
          </span>
          <span className="font-mono text-[11px] text-emerald-400">
            ● 2 peers online
          </span>
        </div>
      </div>

      {/* Main Stage */}
      <div className="bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.08),transparent_50%),radial-gradient(ellipse_at_top_right,rgba(129,140,248,0.08),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(249,115,22,0.07),transparent_60%)] px-4 py-6 sm:px-8 sm:py-12">
        <style>{`
          @keyframes packetRight {
            0% { left: 0%; opacity: 0; transform: scale(0.8); }
            15% { opacity: 1; transform: scale(1); }
            85% { opacity: 1; transform: scale(1); }
            100% { left: calc(100% - 10px); opacity: 0; transform: scale(0.8); }
          }
          @keyframes packetLeft {
            0% { left: calc(100% - 10px); opacity: 0; transform: scale(0.8); }
            15% { opacity: 1; transform: scale(1); }
            85% { opacity: 1; transform: scale(1); }
            100% { left: 0%; opacity: 0; transform: scale(0.8); }
          }
          @keyframes packetDown {
            0% { top: 0%; opacity: 0; transform: scale(0.8); }
            15% { opacity: 1; transform: scale(1); }
            85% { opacity: 1; transform: scale(1); }
            100% { top: calc(100% - 10px); opacity: 0; transform: scale(0.8); }
          }
          @keyframes packetUp {
            0% { top: calc(100% - 10px); opacity: 0; transform: scale(0.8); }
            15% { opacity: 1; transform: scale(1); }
            85% { opacity: 1; transform: scale(1); }
            100% { top: 0%; opacity: 0; transform: scale(0.8); }
          }
        `}</style>
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-12 sm:gap-5">
          {/* Laptop */}
          <div
            className={`sm:col-span-5 rounded-xl border p-4 sm:p-6 transition-all duration-500 ease-out ${step === "create-laptop"
                ? "border-orange-500/60 bg-orange-500/5"
                : step === "synced" || step === "pc-received"
                  ? "border-emerald-500/40 bg-emerald-500/5"
                  : "border-zinc-800 bg-zinc-900/50"
              }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400">
                  <LuLaptop className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-xs font-medium text-zinc-100">
                    Laptop
                  </span>
                  <span className="block font-mono text-[10px] text-zinc-500">
                    192.168.1.87 • Arch
                  </span>
                </div>
              </div>
              {step === "create-laptop" && (
                <span className="rounded bg-orange-500/20 px-1.5 py-0.5 font-mono text-[10px] text-orange-400">
                  + new
                </span>
              )}
              {(step === "synced" || step === "pc-received") && (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
                  <FiCheck className="h-2.5 w-2.5" />
                  synced
                </span>
              )}
            </div>

            {/* File Box */}
            <div className="mt-4 min-h-[104px] sm:min-h-[144px] rounded-lg border border-zinc-800/80 bg-zinc-950/90 p-3 sm:p-3.5 font-mono text-xs">
              <div className="mb-2.5 flex items-center justify-between border-b border-zinc-800/70 pb-2 text-[10px]">
                <span className="flex items-center gap-1.5 text-sky-400">
                  <FiFolder className="h-3 w-3" />
                  ~/BixSync
                </span>
                <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-zinc-400">
                  {laptopHasFile ? "1 file" : "0 files"}
                </span>
              </div>
              {laptopHasFile ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-zinc-200">
                      <FiFileText className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                      <span className="truncate font-medium">notes.txt</span>
                    </div>
                    <span className="rounded border border-sky-500/20 bg-sky-500/10 px-1.5 py-0.5 text-[9px] text-sky-300">
                      {laptopEdited ? "21 B" : "0 B"}
                    </span>
                  </div>
                  <p className="text-[10px] leading-relaxed text-zinc-500">
                    {laptopEdited ? (
                      <span className="text-emerald-400">
                        &quot;BIGBEASTISHANk is cool&quot;
                      </span>
                    ) : (
                      "(empty file)"
                    )}
                  </p>
                  <p className="pt-1 font-mono text-[9px] text-zinc-600">
                    sha256: {laptopEdited ? "9f86d08..." : "e3b0c44..."}
                  </p>
                </div>
              ) : (
                <div className="flex h-[54px] items-center justify-center text-[10px] text-zinc-600">
                  ~/BixSync (empty)
                </div>
              )}
            </div>
          </div>

          {/* LAN Connection / Animated Pulse */}
          <div className="sm:col-span-2 flex flex-col items-center justify-center gap-2 py-1 sm:py-0">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                syncingRight
                  ? "border-orange-500/40 bg-orange-500/15 text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.35)]"
                  : syncingLeft
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.35)]"
                    : "border-zinc-800 bg-zinc-900/80 text-sky-400"
              }`}
            >
              <FiWifi className="h-3.5 w-3.5" />
            </span>

            {/* Vertical Track (Mobile) */}
            <div className="relative flex h-12 w-6 justify-center sm:hidden">
              <div
                className={`h-full w-[2px] rounded-full transition-colors duration-500 ${
                  syncingRight
                    ? "bg-orange-500/40"
                    : syncingLeft
                      ? "bg-emerald-500/40"
                      : "bg-zinc-800"
                }`}
              />
              {syncingRight && (
                <span
                  className="absolute h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_12px_3px_rgba(249,115,22,0.8)]"
                  style={{ animation: "packetDown 1.1s ease-in-out infinite" }}
                />
              )}
              {syncingLeft && (
                <span
                  className="absolute h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_3px_rgba(16,185,129,0.8)]"
                  style={{ animation: "packetUp 1.1s ease-in-out infinite" }}
                />
              )}
            </div>

            {/* Horizontal Track (Desktop) */}
            <div className="relative hidden h-6 w-full items-center sm:flex">
              <div
                className={`h-[2px] w-full rounded-full transition-colors duration-500 ${
                  syncingRight
                    ? "bg-orange-500/40"
                    : syncingLeft
                      ? "bg-emerald-500/40"
                      : "bg-zinc-800"
                }`}
              />
              {syncingRight && (
                <span
                  className="absolute h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_12px_3px_rgba(249,115,22,0.8)]"
                  style={{ animation: "packetRight 1.1s ease-in-out infinite" }}
                />
              )}
              {syncingLeft && (
                <span
                  className="absolute h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_3px_rgba(16,185,129,0.8)]"
                  style={{ animation: "packetLeft 1.1s ease-in-out infinite" }}
                />
              )}
            </div>

            <span className="font-mono text-[11px] text-zinc-400 transition-opacity duration-300 sm:hidden">
              {syncingRight ? "syncing ↓" : syncingLeft ? "↑ syncing" : "LAN"}
            </span>
            <span className="hidden font-mono text-[11px] text-zinc-400 transition-opacity duration-300 sm:inline">
              {syncingRight ? "syncing →" : syncingLeft ? "← syncing" : "LAN"}
            </span>
          </div>

          {/* Desktop PC */}
          <div
            className={`sm:col-span-5 rounded-xl border p-4 sm:p-6 transition-all duration-500 ease-out ${step === "edit-pc"
                ? "border-orange-500/60 bg-orange-500/5"
                : step === "synced" || step === "pc-received"
                  ? "border-emerald-500/40 bg-emerald-500/5"
                  : "border-zinc-800 bg-zinc-900/50"
              }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                  <FiMonitor className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-xs font-medium text-zinc-100">
                    Desktop PC
                  </span>
                  <span className="block font-mono text-[10px] text-zinc-500">
                    192.168.1.42 • Ubuntu
                  </span>
                </div>
              </div>
              {step === "edit-pc" && (
                <span className="rounded bg-orange-500/20 px-1.5 py-0.5 font-mono text-[10px] text-orange-400">
                  edited
                </span>
              )}
              {(step === "synced" || step === "pc-received") && (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
                  <FiCheck className="h-2.5 w-2.5" />
                  synced
                </span>
              )}
            </div>

            {/* File Box */}
            <div className="mt-4 min-h-[104px] sm:min-h-[144px] rounded-lg border border-zinc-800/80 bg-zinc-950/90 p-3 sm:p-3.5 font-mono text-xs">
              <div className="mb-2.5 flex items-center justify-between border-b border-zinc-800/70 pb-2 text-[10px]">
                <span className="flex items-center gap-1.5 text-indigo-400">
                  <FiFolder className="h-3 w-3" />
                  ~/BixSync
                </span>
                <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-zinc-400">
                  {pcHasFile ? "1 file" : "0 files"}
                </span>
              </div>
              {pcHasFile ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-zinc-200">
                      <FiFileText className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                      <span className="truncate font-medium">notes.txt</span>
                    </div>
                    <span className="rounded border border-indigo-500/20 bg-indigo-500/10 px-1.5 py-0.5 text-[9px] text-indigo-300">
                      {pcEdited ? "21 B" : "0 B"}
                    </span>
                  </div>
                  <p className="text-[10px] leading-relaxed text-zinc-500">
                    {pcEdited ? (
                      <span className="text-emerald-400">
                        &quot;BIGBEASTISHANk is cool&quot;
                      </span>
                    ) : (
                      "(empty file)"
                    )}
                  </p>
                  <p className="pt-1 font-mono text-[9px] text-zinc-600">
                    sha256: {pcEdited ? "9f86d08..." : "e3b0c44..."}
                  </p>
                </div>
              ) : (
                <div className="flex h-[54px] items-center justify-center text-[10px] text-zinc-600">
                  ~/BixSync (empty)
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Live Event Log Strip */}
        <div className="mt-6 flex items-center justify-between rounded-lg border border-zinc-800/80 bg-zinc-900/50 px-3.5 py-2 font-mono text-[11px]">
          <div className="flex items-center gap-2 truncate">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                syncingRight
                  ? "bg-orange-400"
                  : syncingLeft || step === "synced" || step === "pc-received"
                    ? "bg-emerald-400"
                    : "bg-sky-400"
              }`}
            />
            <span className="truncate text-zinc-300">
              {step === "idle" && "[udp] 2 peers discovered on 0.0.0.0:2637"}
              {step === "create-laptop" && "[fs] created ~/BixSync/notes.txt (0 B)"}
              {step === "sync-to-pc" && "[sync] streaming notes.txt → 192.168.1.42"}
              {step === "pc-received" && "[manifest] notes.txt verified (0 B • 2ms)"}
              {step === "edit-pc" && "[fs] saved ~/BixSync/notes.txt (21 B)"}
              {step === "sync-to-laptop" && "[sync] streaming notes.txt → 192.168.1.87"}
              {step === "synced" && "[manifest] state converged • 0 conflicts"}
            </span>
          </div>
          <span className="ml-3 shrink-0 rounded bg-zinc-950 px-2 py-0.5 text-[10px] text-zinc-400">
            {syncingRight || syncingLeft ? "LAN • 2ms" : "SHA-256"}
          </span>
        </div>

        {/* Status Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3.5">
          <span className="font-mono text-xs text-zinc-300">
            {STEPS[stepIndex].label}
          </span>
          <div className="flex items-center gap-1.5">
            {STEPS.map((s, idx) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${idx === stepIndex
                    ? "w-4 bg-orange-500"
                    : "w-1.5 bg-zinc-700"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
