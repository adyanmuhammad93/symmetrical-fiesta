import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import ThemeInit from "./ThemeInit";

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost"),
  title: {
    default: "EZclass — English Placement Test",
    template: "%s | EZclass",
  },
  description:
    "Discover your English level with our quick AI-powered adaptive placement test and get instant results.",
  applicationName: "EZclass",
  generator: "Next.js",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "EZclass",
    title: "EZclass — English Placement Test",
    description:
      "Discover your English level with our quick AI-powered adaptive placement test and get instant results.",
    images: [{ url: "/hero-image.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EZclass — English Placement Test",
    description:
      "Discover your English level with our quick AI-powered adaptive placement test and get instant results.",
    images: ["/hero-image.png"],
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.className} antialiased`}>
        {/* Sync dark mode class from saved preference */}
        {/* This ensures routes without the Header still follow the theme */}
        <ThemeInit />
        {children}
      </body>
    </html>
  );
}
