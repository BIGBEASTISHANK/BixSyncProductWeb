const REPO_URL = "https://github.com/BIGBEASTISHANK/BixSync";
const RELEASES_URL = "https://github.com/BIGBEASTISHANK/BixSync/releases";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-800/80 pt-8">
      <div className="flex flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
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
