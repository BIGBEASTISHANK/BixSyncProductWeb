const REPO_URL = "https://github.com/BIGBEASTISHANK/BixSync";
const RELEASES_URL = "https://github.com/BIGBEASTISHANK/BixSync/releases";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-800/80 pt-10">
      {/* AI Use Declaration */}
      <div className="mb-8 rounded-lg border border-zinc-800/70 bg-zinc-950/60 p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="sm:max-w-xs">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              AI Use Declaration
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Transparency on how AI was used across the project.
            </p>
          </div>
          <div className="grid flex-1 gap-4 text-xs sm:grid-cols-2">
            <div>
              <span className="font-mono text-zinc-400">Website: </span>
              <span className="text-zinc-500">
                AI-assisted tools were used to design and build this product
                website.
              </span>
            </div>
            <div>
              <span className="font-mono text-orange-400">
                BixSync Software:{" "}
              </span>
              <span className="text-zinc-400">
                AI was used strictly for analysis and debugging. The entire
                codebase was written by a human developer, with no AI-generated
                code copied or pasted.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Links */}
      <div className="flex flex-col items-center justify-between gap-4 border-t border-zinc-800/60 pt-6 text-xs text-zinc-500 sm:flex-row">
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-300 transition hover:text-white"
          >
            BixSync • GPLv3 on GitHub
          </a>
          <span aria-hidden="true">•</span>
          <span>
            Made by{" "}
            <a
              href="https://bigbeastishank.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-300 transition hover:text-orange-400"
            >
              BIGBEASTISHANK
            </a>
          </span>
          <span aria-hidden="true">•</span>
          <span>
            Promotional help by{" "}
            <a
              href="https://github.com/BYAUGUSTUS/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-300 transition hover:text-orange-400"
            >
              Augustus
            </a>
          </span>
        </p>
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-zinc-400 transition hover:text-orange-400"
        >
          GitHub Releases →
        </a>
      </div>
    </footer>
  );
}
