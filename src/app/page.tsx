import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import WhyBixSync from "@/components/WhyBixSync";
import Benchmark from "@/components/Benchmark";
import Downloads from "@/components/Downloads";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "BixSync",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Linux",
  description:
    "Zero-config, peer-to-peer folder-based local network file synchronization built in Rust. No central server, no cloud.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-12">
          <a href="#" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100">
            <img
              src="/BixSync.png"
              alt="BixSync"
              className="h-6 w-6 rounded object-cover"
            />
            <span>BixSync</span>
            <span className="hidden rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[11px] font-normal text-zinc-400 sm:inline-block">
              v2.30.11
            </span>
          </a>

          <nav className="flex items-center gap-6 text-sm text-zinc-400">
            <a href="#how-it-works" className="hidden transition hover:text-zinc-100 sm:inline">
              How it works
            </a>
            <a href="#why-bixsync" className="hidden transition hover:text-zinc-100 sm:inline">
              Architecture
            </a>
            <a href="#benchmark" className="hidden transition hover:text-zinc-100 sm:inline">
              Benchmark
            </a>
            <a href="#downloads" className="transition hover:text-zinc-100">
              Downloads
            </a>
            <a
              href="https://github.com/BIGBEASTISHANK/BixSync"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-14 pb-20 sm:px-8 lg:px-12 lg:pt-20">
        <Hero />
        <HowItWorks />
        <WhyBixSync />
        <Benchmark />
        <Downloads />
        <Footer />
      </main>
    </div>
  );
}
