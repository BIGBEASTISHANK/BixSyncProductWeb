import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import AIUseDisclouser from "@/components/AIUseDisclouser";
import WhyBixSync from "@/components/WhyBixSync";
import Downloads from "@/components/Downloads";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "BixSync",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Windows, macOS, Linux",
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
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#0b0f19] via-[#0e1424] to-[#111827] text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Subtle dot-grid overlay */}
      <div className="pointer-events-none fixed inset-0 bg-dot-grid opacity-70" />

      {/* Ambient radial glows */}
      <div className="pointer-events-none fixed -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-[#38bdf8]/10 blur-[120px]" />
      <div className="pointer-events-none fixed top-1/3 -right-40 h-[480px] w-[480px] rounded-full bg-[#f97316]/10 blur-[130px]" />
      <div className="pointer-events-none fixed -bottom-48 left-1/3 h-[420px] w-[420px] rounded-full bg-[#38bdf8]/8 blur-[130px]" />

      {/* Subtle geometric background rings & network accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 right-1/4 h-96 w-96 rounded-full border border-slate-700/20" />
        <div className="absolute -top-12 right-[23%] h-72 w-72 rounded-full border border-[#38bdf8]/10" />
        <div className="absolute bottom-16 -left-24 h-80 w-80 rounded-full border border-[#f97316]/10" />
        <div className="absolute top-1/2 left-10 h-2 w-2 rounded-full bg-[#38bdf8]/40 shadow-[0_0_12px_#38bdf8]" />
        <div className="absolute top-1/4 right-16 h-2 w-2 rounded-full bg-[#f97316]/40 shadow-[0_0_12px_#f97316]" />
        <div className="absolute bottom-1/4 right-1/3 h-1.5 w-1.5 rounded-full bg-[#38bdf8]/35 shadow-[0_0_10px_#38bdf8]" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-6 pt-14 pb-16 sm:px-8 lg:px-12 lg:pt-20">
        <Hero />
        <HowItWorks />
        <AIUseDisclouser />
        <WhyBixSync />
        <Downloads />
        <Footer />
      </main>
    </div>
  );
}
