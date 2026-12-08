import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS } from "@/lib/business-data";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#173C43",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Ezzaari Riparazioni | Interventi idraulici a Ferrara",
    template: "%s | Ezzaari Riparazioni — Ferrara",
  },
  description:
    "Interventi idraulici a Ferrara e dintorni: ricerca perdite, rimozione intasamenti, montaggio sanitari, box doccia, boiler, condizionatori, impianti e ristrutturazione bagno. Tel. 327 090 6000.",
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: BUSINESS.name,
    title: "Ezzaari Riparazioni | Interventi idraulici a Ferrara",
    description:
      "Riparazioni, installazioni e lavori per il bagno a Ferrara e dintorni. Contatta direttamente Ezzaari Riparazioni: 327 090 6000.",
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
      <body className="min-h-full flex flex-col bg-[#F7F7F4] text-[#202729]">
        <a
          href="#contenuto-principale"
          className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#173C43] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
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
