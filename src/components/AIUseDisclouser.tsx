export default function AIUseDisclouser() {
  return (
    <section className="mt-16">
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6 sm:p-7">
        <div className="mb-4 flex items-center justify-between border-b border-zinc-800/80 pb-3">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            AI Use Declaration
          </h2>
          <span className="font-mono text-[11px] text-zinc-500">
            Transparency Note
          </span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs text-zinc-400">Website</p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
              AI-assisted tools were used to design and build this product
              website.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs text-orange-500">
              BixSync Software
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
              AI was used strictly for analysis and debugging. The entire
              codebase was written by a human developer, with no AI-generated
              code copied or pasted.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
