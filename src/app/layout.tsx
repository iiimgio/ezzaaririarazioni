import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { BUSINESS } from "@/lib/business-data";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#202522",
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
    <html lang="it" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FAFAF8] text-[#202522] font-sans">
        <a
          href="#contenuto-principale"
          className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#285B63] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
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
