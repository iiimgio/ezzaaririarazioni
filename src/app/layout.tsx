import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { BUSINESS } from "@/lib/business-data";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#202725",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ezzaaririarazioni.vercel.app"),
  title: {
    default: "Ezzaari Riparazioni | Idraulico a Ferrara e dintorni",
    template: "%s | Ezzaari Riparazioni — Ferrara",
  },
  description:
    "Interventi idraulici a Ferrara e dintorni: ricerca perdite, disostruzione scarichi, montaggio sanitari, box doccia, boiler, impianti e ristrutturazione bagno. Chiama 327 090 6000.",
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: BUSINESS.name,
    title: "Ezzaari Riparazioni | Idraulico a Ferrara e dintorni",
    description:
      "Riparazioni idrauliche, impianti e lavori per il bagno a Ferrara e dintorni. Contatto diretto con Abdellatif Ezzaari: 327 090 6000.",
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
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F7F3] text-[#202725]">
        <a
          href="#contenuto-principale"
          className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#244A48] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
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
