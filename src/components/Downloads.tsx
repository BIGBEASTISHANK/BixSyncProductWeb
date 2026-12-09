"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import { FiDownload } from "react-icons/fi";

const RELEASES_URL = "https://github.com/BIGBEASTISHANK/BixSync/releases";
const RELEASES_API_URL = "https://api.github.com/repos/BIGBEASTISHANK/BixSync/releases";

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

	const latestRelease = releases[0];
	const previousReleases = releases.slice(1);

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
					Grab the latest release or browse previous versions from GitHub.
				</p>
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
				</div>
			)}
		</section>
	);
}
