"use client";

import { useEffect, useState } from "react";
import { FiFileText, FiMonitor, FiCheck } from "react-icons/fi";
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
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/60 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-orange-500" />
          <span>~/BixSync • Live LAN Sync</span>
        </div>
        <span className="font-mono text-[11px] text-emerald-400">
          ● 2 peers online
        </span>
      </div>

      {/* Main Stage */}
      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-11 items-center gap-2 sm:gap-3">
          {/* Laptop */}
          <div
            className={`col-span-5 rounded-xl border p-3.5 transition-all duration-300 ${step === "create-laptop"
                ? "border-orange-500/60 bg-orange-500/5"
                : step === "synced" || step === "pc-received"
                  ? "border-emerald-500/40 bg-emerald-500/5"
                  : "border-zinc-800 bg-zinc-900/50"
              }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <LuLaptop className="h-4 w-4 text-zinc-300" />
                <span className="font-mono text-xs font-medium text-zinc-200">
                  Laptop
                </span>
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
            <div className="mt-3 min-h-[76px] rounded-lg border border-zinc-800/80 bg-zinc-950/80 p-2.5 font-mono text-[11px]">
              {laptopHasFile ? (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-zinc-200">
                    <FiFileText className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                    <span className="truncate font-medium">notes.txt</span>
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
                </div>
              ) : (
                <div className="flex h-[54px] items-center justify-center text-[10px] text-zinc-600">
                  ~/BixSync (empty)
                </div>
              )}
            </div>
          </div>

          {/* LAN Connection / Animated Pulse */}
          <div className="col-span-1 flex flex-col items-center justify-center">
            <div className="relative flex h-8 w-full items-center justify-center">
              <div className="h-[2px] w-full bg-zinc-800" />
              {syncingRight && (
                <div className="absolute flex items-center justify-center">
                  <span className="h-2.5 w-2.5 animate-ping rounded-full bg-orange-500" />
                  <span className="absolute h-2 w-2 rounded-full bg-orange-400" />
                </div>
              )}
              {syncingLeft && (
                <div className="absolute flex items-center justify-center">
                  <span className="h-2.5 w-2.5 animate-ping rounded-full bg-emerald-500" />
                  <span className="absolute h-2 w-2 rounded-full bg-emerald-400" />
                </div>
              )}
            </div>
            <span className="font-mono text-[10px] text-zinc-500">
              {syncingRight ? "→" : syncingLeft ? "←" : "LAN"}
            </span>
          </div>

          {/* Desktop PC */}
          <div
            className={`col-span-5 rounded-xl border p-3.5 transition-all duration-300 ${step === "edit-pc"
                ? "border-orange-500/60 bg-orange-500/5"
                : step === "synced" || step === "pc-received"
                  ? "border-emerald-500/40 bg-emerald-500/5"
                  : "border-zinc-800 bg-zinc-900/50"
              }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FiMonitor className="h-4 w-4 text-zinc-300" />
                <span className="font-mono text-xs font-medium text-zinc-200">
                  Desktop PC
                </span>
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
            <div className="mt-3 min-h-[76px] rounded-lg border border-zinc-800/80 bg-zinc-950/80 p-2.5 font-mono text-[11px]">
              {pcHasFile ? (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-zinc-200">
                    <FiFileText className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                    <span className="truncate font-medium">notes.txt</span>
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
                </div>
              ) : (
                <div className="flex h-[54px] items-center justify-center text-[10px] text-zinc-600">
                  ~/BixSync (empty)
                </div>
              )}
            </div>
          </div>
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
