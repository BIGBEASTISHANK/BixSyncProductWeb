"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import { FiDownload, FiExternalLink } from "react-icons/fi";

const RELEASES_URL = "https://github.com/BIGBEASTISHANK/BixSync/releases";
const RELEASES_API_URL = "https://api.github.com/repos/BIGBEASTISHANK/BixSync/releases";
const AUR_URL = "https://aur.archlinux.org/packages/bixsync-bin";
const COPR_URL = "https://copr.fedorainfracloud.org/coprs/bigbeastishank/bixsync-bin/";

interface GitHubAsset {
	id: number;
	name: string;
	browser_download_url: string;
	size: number;
}

interface GitHubRelease {
	id: number;
	tag_name: string;
	name: string;
	body: string;
	published_at: string;
	html_url: string;
	prerelease?: boolean;
	assets: GitHubAsset[];
}

function ReleaseNotes({ body, compact = false }: { body: string; compact?: boolean }) {
	const [expanded, setExpanded] = useState(false);
	const isLong = body.length > 180 || body.split("\n").length > 3;

	return (
		<div className={compact ? "mt-2" : "mt-3"}>
			<motion.div
				initial={false}
				animate={{ height: !expanded && isLong ? 80 : "auto" }}
				transition={{ duration: 0.3, ease: "easeInOut" }}
				className="relative overflow-hidden"
			>
				<div
					className={`space-y-1.5 leading-relaxed ${
						compact ? "text-xs text-zinc-400" : "text-sm text-zinc-300"
					} [&_h1]:font-semibold [&_h1]:text-zinc-100 [&_h2]:font-semibold [&_h2]:text-zinc-100 [&_h3]:font-semibold [&_h3]:text-zinc-200 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:my-0.5 [&_code]:rounded [&_code]:border [&_code]:border-zinc-800 [&_code]:bg-zinc-900 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:text-zinc-200 [&_a]:text-orange-400 [&_a]:underline [&_strong]:text-zinc-100`}
				>
					<ReactMarkdown>{body}</ReactMarkdown>
				</div>
				{!expanded && isLong && (
					<div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-zinc-950 to-transparent" />
				)}
			</motion.div>
			{isLong && (
				<button
					type="button"
					onClick={() => setExpanded((prev) => !prev)}
					className="mt-1.5 cursor-pointer font-mono text-xs font-medium text-orange-400 transition hover:text-orange-300 select-none"
				>
					{expanded ? "Show less ↑" : "Show more ↓"}
				</button>
			)}
		</div>
	);
}

export default function Downloads() {
	const [releases, setReleases] = useState<GitHubRelease[]>([]);
	const [loadingReleases, setLoadingReleases] = useState(true);
	const [releasesError, setReleasesError] = useState(false);
	const [activeDistro, setActiveDistro] = useState<"arch" | "fedora" | "other">("arch");

	useEffect(() => {
		let active = true;
		fetch(RELEASES_API_URL)
			.then((res) => {
				if (!res.ok) throw new Error("Failed to fetch releases");
				return res.json();
			})
			.then((data: GitHubRelease[]) => {
				if (active && Array.isArray(data)) {
					setReleases(data);
				}
			})
			.catch(() => {
				if (active) setReleasesError(true);
			})
			.finally(() => {
				if (active) setLoadingReleases(false);
			});
		return () => {
			active = false;
		};
	}, []);

	const stableReleases = releases.filter((rel) => !rel.prerelease);
	const prereleases = releases.filter((rel) => rel.prerelease);
	const latestRelease = stableReleases[0];
	const previousReleases = stableReleases.slice(1);
	const versionTag = latestRelease?.tag_name || prereleases[0]?.tag_name || "v2.30.11";

	return (
		<section
			id="downloads"
			className="mt-28 border-t border-zinc-800 pt-16"
		>
			<div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
				<div>
					<p className="font-mono text-xs uppercase tracking-wider text-orange-500">
						04 / Releases
					</p>
					<h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
						Downloads
					</h2>
				</div>
				<p className="text-sm text-zinc-400">
					Grab the latest release from GitHub or install via your distro&apos;s package repository.
				</p>
			</div>

			{/* Popular Distros */}
			<div className="mb-8 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5 sm:p-6">
				<div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-4 sm:flex-row sm:items-center">
					<div>
						<h3 className="font-mono text-sm font-semibold text-zinc-100">
							Download for Popular Distros
						</h3>
						<p className="mt-1 text-xs text-zinc-400">
							Install directly from community repositories and enable the systemd user service.
						</p>
					</div>
					<div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-1">
						<button
							type="button"
							onClick={() => setActiveDistro("arch")}
							className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs font-medium transition select-none ${
								activeDistro === "arch"
									? "bg-orange-600 text-white"
									: "text-zinc-400 hover:text-zinc-200"
							}`}
						>
							Arch-based Distros
						</button>
						<button
							type="button"
							onClick={() => setActiveDistro("fedora")}
							className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs font-medium transition select-none ${
								activeDistro === "fedora"
									? "bg-orange-600 text-white"
									: "text-zinc-400 hover:text-zinc-200"
							}`}
						>
							Fedora 43+
						</button>
						<button
							type="button"
							onClick={() => setActiveDistro("other")}
							className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs font-medium transition select-none ${
								activeDistro === "other"
									? "bg-orange-600 text-white"
									: "text-zinc-400 hover:text-zinc-200"
							}`}
						>
							Other Distros
						</button>
					</div>
				</div>

				{activeDistro === "arch" ? (
					<div className="mt-5 space-y-4">
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Install with <code className="text-orange-400">paru</code>:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>paru -S bixsync-bin</code>
							</pre>
						</div>
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Or install with <code className="text-orange-400">yay</code>:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>yay -S bixsync-bin</code>
							</pre>
						</div>
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Or build manually with <code className="text-orange-400">makepkg -si</code>:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>{`git clone https://aur.archlinux.org/bixsync-bin.git\ncd bixsync-bin\nmakepkg -si`}</code>
							</pre>
						</div>
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Enable and start the user service:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>systemctl --user enable --now bixsync.service</code>
							</pre>
						</div>
						<div>
							<a
								href={AUR_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-orange-400 transition hover:text-orange-300 hover:underline select-none"
							>
								View bixsync-bin on AUR
								<FiExternalLink className="h-3.5 w-3.5" />
							</a>
						</div>
					</div>
				) : activeDistro === "fedora" ? (
					<div className="mt-5 space-y-4">
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Enable COPR repository:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>{`sudo dnf install dnf-plugins-core\nsudo dnf copr enable bigbeastishank/bixsync-bin`}</code>
							</pre>
						</div>
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Install BixSync:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>sudo dnf install bixsync</code>
							</pre>
						</div>
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Enable and start the user service:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>{`systemctl --user daemon-reload\nsystemctl --user enable --now bixsync.service`}</code>
							</pre>
						</div>
						<div>
							<a
								href={COPR_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-orange-400 transition hover:text-orange-300 hover:underline select-none"
							>
								View on Fedora COPR
								<FiExternalLink className="h-3.5 w-3.5" />
							</a>
						</div>
					</div>
				) : (
					<div className="mt-5 space-y-4">
						<p className="text-xs leading-relaxed text-zinc-400">
							Download the binary directly from the GitHub Releases below, or install system-wide with <code className="text-orange-400">curl</code>:
						</p>
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Install BixSync:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>{`sudo install -d /opt/bixsync /usr/local/bin /usr/share/pixmaps /usr/lib/systemd/user\nsudo curl -fsSL https://github.com/BIGBEASTISHANK/BixSync/releases/download/${versionTag}/bixsync-linux-x86_64 -o /opt/bixsync/bixsync-linux-x86_64\nsudo chmod 755 /opt/bixsync/bixsync-linux-x86_64\nsudo ln -sf /opt/bixsync/bixsync-linux-x86_64 /usr/local/bin/bixsync\nsudo curl -fsSL https://bixsync.vercel.app/BixSync.png -o /usr/share/pixmaps/bixsync.png\nsudo curl -fsSL https://github.com/BIGBEASTISHANK/BixSync/releases/download/${versionTag}/bixsync.service -o /usr/lib/systemd/user/bixsync.service`}</code>
							</pre>
						</div>
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Enable and start the user service:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>{`systemctl --user daemon-reload\nsystemctl --user enable --now bixsync.service`}</code>
							</pre>
						</div>
						<div>
							<p className="mb-2 font-mono text-xs font-medium text-zinc-300">
								Remove BixSync:
							</p>
							<pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
								<code>{`systemctl --user disable --now bixsync.service\nsudo rm -rf /opt/bixsync /usr/local/bin/bixsync /usr/share/pixmaps/bixsync.png /usr/lib/systemd/user/bixsync.service\nsystemctl --user daemon-reload`}</code>
							</pre>
						</div>
					</div>
				)}
			</div>

			{loadingReleases ? (
				<div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6 text-center font-mono text-xs text-zinc-400">
					Fetching releases from GitHub...
				</div>
			) : releasesError || releases.length === 0 ? (
				<div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-6 text-center">
					<p className="text-sm text-zinc-400">Unable to load releases right now.</p>
					<a
						href={RELEASES_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-orange-500 select-none"
					>
						<FiDownload className="h-3.5 w-3.5" />
						View Releases on GitHub
					</a>
				</div>
			) : (
				<div className="space-y-6">
					{/* Current / Latest Version */}
					{latestRelease && (
						<div className="rounded-xl border border-orange-500/30 bg-zinc-900/60 p-6">
							<div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
								{/* Current Version + Date on mobile */}
								<div className="flex items-center justify-between md:contents">
									<span className="rounded border border-orange-500/30 bg-orange-500/10 px-2 py-0.5 font-mono text-xs font-medium text-orange-400 select-none">
										Latest
									</span>

									<span className="font-mono text-xs text-zinc-500 select-none md:order-last">
										{new Date(latestRelease.published_at).toLocaleDateString(undefined, {
											year: "numeric",
											month: "short",
											day: "numeric",
										})}
									</span>
								</div>

								{/* Title + Version */}
								<div className="flex flex-wrap items-center gap-2 md:mr-auto md:ml-3">
									<h3 className="font-mono text-lg font-bold text-white select-none">
										{latestRelease.name || latestRelease.tag_name}
									</h3>

									{latestRelease.name && latestRelease.name !== latestRelease.tag_name && (
										<span className="font-mono text-xs text-slate-400 select-none">
											({latestRelease.tag_name})
										</span>
									)}
								</div>
							</div>

							{latestRelease.body && <ReleaseNotes body={latestRelease.body} />}

							<div className="mt-4">
								<a
									href={latestRelease.html_url}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-orange-500 select-none"
								>
									<FiDownload className="h-3.5 w-3.5" />
									Download from Release
								</a>
							</div>
						</div>
					)}

					{/* Previous Versions */}
					{previousReleases.length > 0 && (
						<div className="rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-5">
							<h4 className="mb-3 font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase select-none">
								Previous Versions
							</h4>
							<div className="divide-y divide-zinc-800/80">
								{previousReleases.map((rel) => (
									<div key={rel.id} className="py-3 text-sm">
										<div className="flex flex-wrap items-center justify-between gap-2">
											<div className="flex flex-wrap items-center gap-2.5">
												<span className="font-mono font-medium text-zinc-200 select-none">
													{rel.name || rel.tag_name}
												</span>
												{rel.name && rel.name !== rel.tag_name && (
													<span className="font-mono text-xs text-zinc-500 select-none">
														({rel.tag_name})
													</span>
												)}
												<span className="font-mono text-xs text-zinc-500 select-none">
													{new Date(rel.published_at).toLocaleDateString(undefined, {
														year: "numeric",
														month: "short",
														day: "numeric",
													})}
												</span>
											</div>
											<a
												href={rel.html_url}
												target="_blank"
												rel="noopener noreferrer"
												className="cursor-pointer font-mono text-xs text-orange-400 transition hover:underline select-none"
											>
												View Release →
											</a>
										</div>
										{rel.body && <ReleaseNotes body={rel.body} compact />}
									</div>
								))}
							</div>
						</div>
					)}

					{/* Pre-release / Unstable */}
					{prereleases.length > 0 && (
						<div className="mt-10 border-t border-zinc-800 pt-8">
							<div className="mb-4 flex items-center justify-between gap-2">
								<div>
									<h3 className="font-mono text-sm font-semibold tracking-wider text-amber-400 uppercase select-none">
										Pre-release / Unstable
									</h3>
									<p className="mt-1 text-xs text-zinc-500">
										Experimental builds that may contain bugs or breaking changes.
									</p>
								</div>
								<span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-400 select-none">
									Unstable
								</span>
							</div>
							<div className="rounded-xl border border-amber-500/30 bg-zinc-950/50 p-5">
								<div className="divide-y divide-zinc-800/80">
									{prereleases.map((rel) => (
										<div key={rel.id} className="py-3 text-sm first:pt-0 last:pb-0">
											<div className="flex flex-wrap items-center justify-between gap-2">
												<div className="flex flex-wrap items-center gap-2.5">
													<span className="font-mono font-medium text-zinc-200 select-none">
														{rel.name || rel.tag_name}
													</span>
													{rel.name && rel.name !== rel.tag_name && (
														<span className="font-mono text-xs text-zinc-500 select-none">
															({rel.tag_name})
														</span>
													)}
													<span className="font-mono text-xs text-zinc-500 select-none">
														{new Date(rel.published_at).toLocaleDateString(undefined, {
															year: "numeric",
															month: "short",
															day: "numeric",
														})}
													</span>
												</div>
												<a
													href={rel.html_url}
													target="_blank"
													rel="noopener noreferrer"
													className="cursor-pointer font-mono text-xs text-amber-400 transition hover:underline select-none"
												>
													View Pre-release →
												</a>
											</div>
											{rel.body && <ReleaseNotes body={rel.body} compact />}
										</div>
									))}
								</div>
							</div>
						</div>
					)}
				</div>
			)}
		</section>
	);
}
