import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { INTRO_SCRIPT } from "@/lib/intro";
import "./globals.css";

const aleo = localFont({
  src: "./fonts/aleo-latin-wght-normal.woff2", weight: "100 900", variable: "--font-display", display: "swap",
  adjustFontFallback: "Times New Roman",
});
const work = localFont({
  src: "./fonts/work-sans-latin-wght-normal.woff2", weight: "100 900", variable: "--font-text", display: "swap",
});

const description =
  "A 149-room resort in an unspoiled river valley north of Ubud, overlooking the forests of Payangan, with an 89-metre heated infinity pool.";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  // Share images must come from wherever this build is hosted.
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3100"),
  title: "Padma Resort Ubud | Luxury Resort in Payangan, Bali",
  description,
  icons: { icon: "/favicon.png" },
  openGraph: { title: "Padma Resort Ubud", description, images: [{ url: "/og.jpg", width: 1200, height: 630 }], type: "website" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#E6EBE4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${aleo.variable} ${work.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} /></head>
      <body>{children}</body>
    </html>
  );
}
