"use client";

import { useEffect, useState } from "react";

const LATEST_RELEASE_API_URL =
	"https://api.github.com/repos/BIGBEASTISHANK/BixSync/releases/latest";

export default function NavbarVersion() {
	const [version, setVersion] = useState("v2.30.11");

	useEffect(() => {
		let active = true;
		fetch(LATEST_RELEASE_API_URL)
			.then((res) => {
				if (!res.ok) throw new Error("Failed to fetch latest release");
				return res.json();
			})
			.then((data: { tag_name?: string }) => {
				if (active && data?.tag_name) {
					setVersion(data.tag_name);
				}
			})
			.catch(() => {
				// Keep fallback version
			});
		return () => {
			active = false;
		};
	}, []);

	return (
		<span className="hidden rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[11px] font-normal text-zinc-400 sm:inline-block">
			{version}
		</span>
	);
}
