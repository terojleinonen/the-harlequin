import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";
import { getSiteUrl } from "@/lib/site-url";
// @ts-ignore: side-effect CSS import - handled by Next.js bundler
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "The Harlequin — Season One: Mercy Harbor",
    template: "%s | The Harlequin",
  },
  description:
    "A prestige supernatural crime anthology. Season One enters Mercy Harbor, a town that performs its own version of the truth.",
  applicationName: "The Harlequin",
  creator: "The Harlequin",
  category: "entertainment",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "The Harlequin",
    title: "The Harlequin — Season One: Mercy Harbor",
    description:
      "Every town performs its own version of the truth.",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Grand Meridian overlooking Mercy Harbor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Harlequin — Season One: Mercy Harbor",
    description:
      "Every town performs its own version of the truth.",
    images: ["/opengraph-image.jpg"],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#030507",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skipLink" href="#main-content">Skip to main content</a>
        <Navigation />
        <div id="main-content">{children}</div>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
