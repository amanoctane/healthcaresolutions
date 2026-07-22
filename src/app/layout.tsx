import type { Metadata, Viewport } from "next";


import "./globals.css";

export const metadata: Metadata = {
  title: "HealthCareSolutions | India's Premier Hospital Compliance & TPA Consultancy",
  description: "End-to-end NABH certification, ROHINI registration, hospital empanelment, and TPA desk outsource services for hospitals across India.",
  metadataBase: new URL("https://healthcaresolutions.co.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HealthCareSolutions | Hospital Compliance & TPA Management",
    description: "Strengthening the operational resilience of modern hospitals with NABH, ROHINI, and TPA expertise.",
    url: "https://healthcaresolutions.co.in",
    siteName: "HealthCareSolutions",
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "HealthCareSolutions Dashboard Preview",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HealthCareSolutions | Hospital Compliance Excellence",
    description: "Orchestrating the intricacies of regulatory excellence for healthcare institutions.",
    images: ["/assets/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#4A7C59",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth font-sans">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-bg-cream text-text-primary">
        {children}
      </body>
    </html>
  );
}

