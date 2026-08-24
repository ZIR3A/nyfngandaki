import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "@/app/globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoSansDevanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600", "700"], variable: "--font-noto-sans-devanagari" });

export const metadata = {
  metadataBase: new URL("https://nyfngandaki.org"),
  title: {
    template: "%s | NYFN Gandaki",
    default: "NYFN Gandaki Province",
  },
  description: "Official Website of NYFN Gandaki",
  openGraph: {
    title: "NYFN Gandaki Province",
    description: "Official Website of NYFN Gandaki",
    url: "https://nyfngandaki.org",
    siteName: "NYFN Gandaki",
    locale: "en_US",
    type: "website",
    images: ["/brand-logo.png"],
  },
  icons: {
    icon: "/brand-logo.png",
    shortcut: "/brand-logo.png",
    apple: "/brand-logo.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "NYFN Gandaki Province",
    description: "Official Website of NYFN Gandaki",
    images: ["/brand-logo.png"],
  },
  other: {
    "google-adsense-account": "ca-pub-1933988685009702",
  },
};

import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1933988685009702"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className={`${inter.variable} ${notoSansDevanagari.variable} font-sans overflow-x-hidden`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster position="bottom-right" richColors />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
