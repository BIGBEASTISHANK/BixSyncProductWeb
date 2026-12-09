import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "@/styles/globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bixsync.com";

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: "BixSync - Peer-to-Peer LAN File Sync, Powered by Rust",
		template: "%s | BixSync",
	},
	description:
		"A lightweight, peer-to-peer local network folder-based file synchronization tool written in Rust. Automatically discovers devices on the same LAN and keeps a shared folder in sync in real time.",
	keywords: [
		"BixSync",
		"peer-to-peer file sync",
		"LAN file synchronization",
		"local network file sync",
		"Rust file sync",
		"zero-config file sharing",
		"offline file sync",
		"P2P folder sync",
	],
	authors: [{ name: "BixSync" }],
	creator: "BixSync",
	publisher: "BixSync",
	alternates: {
		canonical: "/",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "/",
		siteName: "BixSync",
		title: "BixSync - Peer-to-Peer LAN File Sync, Powered by Rust",
		description:
			"Zero-config, peer-to-peer folder-based local network file synchronization built in Rust. No central server, no cloud.",
		images: [
			{
				url: "/BixSync.png",
				width: 1200,
				height: 630,
				alt: "BixSync - Peer-to-Peer LAN File Sync",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "BixSync - Peer-to-Peer LAN File Sync, Powered by Rust",
		description:
			"Zero-config, peer-to-peer folder-based local network file synchronization built in Rust. No central server, no cloud.",
		images: ["/BixSync.png"],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	icons: {
		icon: "/BixSync.png",
		apple: "/BixSync.png",
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased dark`}
		>
			<body className="min-h-full flex flex-col bg-[#09090b] text-zinc-100 selection:bg-orange-500/30 selection:text-orange-200">
				{children}
				<Script
					src="https://cdn.counter.dev/script.js"
					data-id="297190ea-2088-4f36-9e54-cadbfc8c65b7"
					data-utcoffset="-5"
					strategy="afterInteractive"
				/>
			</body>
		</html>
	);
}
