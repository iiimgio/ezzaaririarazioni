import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS } from "@/lib/business-data";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#14283A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Ezzaari Riparazioni | Idraulico a Ferrara e dintorni",
    template: "%s | Ezzaari Riparazioni — Ferrara",
  },
  description:
    "Interventi idraulici a Ferrara e dintorni: ricerca perdite, disostruzione intasamenti, montaggio sanitari e box doccia, boiler, condizionatori, impianti e ristrutturazione bagno. Chiama 327 090 6000.",
  keywords: [
    "idraulico Ferrara",
    "Ezzaari Riparazioni",
    "ricerca perdite Ferrara",
    "rimozione intasamenti Ferrara",
    "montaggio sanitari Ferrara",
    "box doccia Ferrara",
    "ristrutturazione bagno Ferrara",
    "boiler Ferrara",
    "impianti idraulici Ferrara",
  ],
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: BUSINESS.name,
    title: "Ezzaari Riparazioni | Interventi idraulici a Ferrara e dintorni",
    description:
      "Riparazioni idrauliche, ricerca perdite, sanitari, box doccia, boiler e ristrutturazione bagno a Ferrara e dintorni. Contatto diretto: 327 090 6000.",
  },
  robots: {
    index: false,
    follow: false,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: BUSINESS.name,
  telephone: BUSINESS.phoneSchema,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.region,
    addressCountry: BUSINESS.country,
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: BUSINESS.areaServed,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F7F4] text-[#252D33]">
        <a
          href="#contenuto-principale"
          className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#14283A] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Vai al contenuto principale
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
