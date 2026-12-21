import type { Metadata, Viewport } from "next";
import AppSignup from "./_components/AppSignup";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
import Preloader from "./_components/Preloader";
import RevealObserver from "./_components/RevealObserver";
import ScrollProgressBar from "./_components/ScrollProgressBar";
import { I18nProvider } from "@/lib/i18n/context";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0B1B3D",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://amortrav.com"),
  title: {
    default: "AMORTRAV · Travel technology in development",
    template: "%s · AMORTRAV",
  },
  description:
    "Discover the AMORTRAV vision for more confident journeys. Luggage and connected travel technology concepts are in development.",
  keywords: [
    "smart luggage",
    "smart bag",
    "AMORTRAV",
    "travel technology",
    "luggage design",
    "travel gear",
    "bag claim",
  ],
  authors: [{ name: "AMORTRAV" }],
  creator: "AMORTRAV",
  publisher: "AMORTRAV",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://amortrav.com",
    siteName: "AMORTRAV",
    title: "AMORTRAV · Travel technology in development",
    description: "Discover the AMORTRAV vision for more confident journeys.",
    images: [
      {
        url: "/img/tile-gate.jpg",
        width: 1200,
        height: 630,
        alt: "AMORTRAV travel concept",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AMORTRAV · Travel technology in development",
    description: "Discover the AMORTRAV vision for more confident journeys.",
    images: ["/img/tile-gate.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://amortrav.com/#organization",
      name: "AMORTRAV",
      url: "https://amortrav.com",
      logo: "https://amortrav.com/img/logo.png",
      description: "A travel technology and luggage design vision in development.",
    },
    {
      "@type": "WebSite",
      "@id": "https://amortrav.com/#website",
      url: "https://amortrav.com",
      name: "AMORTRAV",
      publisher: {
        "@id": "https://amortrav.com/#organization",
      },
    },
  ],
};

// Every page shares the header, the app signup and the footer (Figma "Page sections", 2020:497).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior lets Next.js turn smooth scrolling off during route changes.
    // suppressHydrationWarning: the client preloader may set data-preloaded after hydration.
    <html lang="en-GB" data-scroll-behavior="smooth" suppressHydrationWarning className="antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="font-sans">
        <I18nProvider>
          <ScrollProgressBar />
          <Preloader />
          <Header />
          <div className="relative mx-auto flex w-full min-w-0 max-w-[1440px] flex-col gap-4 px-3 pt-[72px] pb-3 sm:pt-[84px] xl:gap-5 xl:px-5 xl:pt-[104px] xl:pb-5">
            <main id="main-content" className="flex w-full min-w-0 flex-col gap-4 xl:gap-5">{children}</main>
            <AppSignup />
            <Footer />
          </div>
          <RevealObserver />
        </I18nProvider>
      </body>
    </html>
  );
}
