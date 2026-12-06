const REPO_URL = "https://github.com/BIGBEASTISHANK/BixSync";
const RELEASES_URL = "https://github.com/BIGBEASTISHANK/BixSync/releases";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800/80 pt-8">
      <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer font-medium text-slate-300 transition hover:text-white"
          >
            BixSync • Open Source on GitHub
          </a>
          <span aria-hidden="true">•</span>
          <span>
            Made by{" "}
            <a
              href="https://bigbeastishank.com"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer font-medium text-slate-200 transition hover:text-[#38bdf8]"
            >
              BIGBEASTISHANK
            </a>
          </span>
        </p>
        <a
          href={RELEASES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer font-medium text-[#f97316] transition hover:text-orange-400"
        >
          GitHub Releases →
        </a>
      </div>
    </footer>
  );
}
