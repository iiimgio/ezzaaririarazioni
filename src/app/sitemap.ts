import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ezzaaririarazioni.vercel.app";
  const lastModified = new Date();

  return [
    { url: `${baseUrl}/`, lastModified, priority: 1.0 },
    { url: `${baseUrl}/servizi`, lastModified, priority: 0.9 },
    { url: `${baseUrl}/attivita`, lastModified, priority: 0.8 },
    { url: `${baseUrl}/contatti`, lastModified, priority: 0.9 },
    { url: `${baseUrl}/privacy-policy`, lastModified, priority: 0.3 },
    { url: `${baseUrl}/cookie-policy`, lastModified, priority: 0.3 },
  ];
}
