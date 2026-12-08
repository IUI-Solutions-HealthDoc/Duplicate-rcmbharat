import { draftMode } from "next/headers";
import type { Metadata } from "next";
import { Spectral, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "RCM Bharat — Where Healthcare Meets Financial Excellence",
  description:
    "Accurate billing and intelligent RCM solutions that strengthen financial outcomes for healthcare providers across India.",
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spectral.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="bg-bg font-sans text-ink antialiased">
        {children}
        {draftMode().isEnabled && (
          <a href="/api/preview/exit" className="fixed bottom-4 left-4 z-[100] rounded bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white">
            Previewing drafts · Exit
          </a>
        )}
      </body>
    </html>
  );
}
