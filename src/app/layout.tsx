import type { Metadata } from "next";
import { Chango, Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const chango = Chango({
	weight: "400",
	variable: "--font-chango",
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
		"Zero-config, peer-to-peer folder-based local network file synchronization built in Rust. Fast, private LAN sync with no central server and no cloud.",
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
			className={`${geistSans.variable} ${geistMono.variable} ${chango.variable} h-full scroll-smooth antialiased dark`}
		>
			<body className="min-h-full flex flex-col bg-[#0b0f19] text-slate-100 selection:bg-orange-500/30 selection:text-orange-200">
				{children}
			</body>
		</html>
	);
}
