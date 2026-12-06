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

export const metadata: Metadata = {
	title: "BixSync - Peer-to-Peer LAN File Sync, Powered by Rust",
	description:
		"Zero-config, peer-to-peer folder based local network file synchronization built in Rust. No central server, no cloud.",
	icons: {
		icon: "/BixSync.png",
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
