import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { ConditionalFooter } from "@/components/ConditionalFooter";
import { FloatingContact } from "@/components/FloatingContact";

export const metadata: Metadata = {
  metadataBase: new URL("https://inkfetish.in"),
  title: "Inkfetish | The Writer's Community",
  description: "Join India's biggest community for writers. We provide tools, resources, and publishing opportunities to help you build a career with your words.",
  openGraph: {
    title: "Inkfetish | The Writer's Community",
    description: "Join India's biggest community for writers. We provide tools, resources, and publishing opportunities to help you build a career with your words.",
    url: "https://www.inkfetish.in",
    siteName: "Inkfetish",
    images: [
      {
        url: "https://www.inkfetish.in/images/link_preview_card_v2.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inkfetish | The Writer's Community",
    description: "Join India's biggest community for writers. We provide tools, resources, and publishing opportunities to help you build a career with your words.",
    images: ["https://www.inkfetish.in/images/link_preview_card_v2.jpg"],
    creator: "@inkfetish",
  },
  icons: {
    icon: "/images/inkfetish_logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Jersey+10&family=Patrick+Hand&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Providers>
          {children}
          <ConditionalFooter />
          <FloatingContact />
        </Providers>
      </body>
    </html>
  );
}
