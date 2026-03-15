import type { Metadata, Viewport } from "next";
import { Cinzel, Exo_2 } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";

// ─── Font Loading ──────────────────────────────────────────────────────────
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-exo2",
  display: "swap",
});

// ─── SEO Metadata ──────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://meridiancrestgroup.com"),
  title: {
    default: "Meridian Crest Group LLC | IT Consulting, Cybersecurity & AI Risk",
    template: "%s | Meridian Crest Group",
  },
  description:
    "Meridian Crest Group delivers elite IT consulting, advanced cybersecurity, and AI-driven Third-Party Risk Management for enterprise, government, and mid-market organizations.",
  keywords: [
    "IT consulting", "cybersecurity", "AI risk management", "TPRM",
    "third-party risk", "SOC", "zero trust", "CMMC", "FedRAMP",
    "managed security", "incident response", "Washington DC",
  ],
  authors: [{ name: "Meridian Crest Group LLC" }],
  creator: "Meridian Crest Group LLC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Meridian Crest Group",
    title: "Meridian Crest Group LLC | IT Consulting, Cybersecurity & AI Risk",
    description:
      "Elite IT consulting, advanced cybersecurity, and AI-driven Third-Party Risk Management for organizations where compromise is not an option.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Meridian Crest Group" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meridian Crest Group LLC",
    description: "Elite IT consulting, cybersecurity, and AI risk management.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070B18",
};

// ─── Root Layout ──────────────────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${exo2.variable}`} suppressHydrationWarning>
      <body className="bg-bg-primary text-text-primary antialiased">
        <AuthProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
