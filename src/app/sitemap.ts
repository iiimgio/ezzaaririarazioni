import type { MetadataRoute } from "next";
import { SERVICE_CATEGORIES, SITE_URL } from "@/lib/business-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, priority: 1.0 },
    { url: `${SITE_URL}/attivita`, lastModified, priority: 0.8 },
    { url: `${SITE_URL}/servizi`, lastModified, priority: 0.9 },
    { url: `${SITE_URL}/lavori`, lastModified, priority: 0.8 },
    { url: `${SITE_URL}/contatti`, lastModified, priority: 0.9 },
    { url: `${SITE_URL}/privacy-policy`, lastModified, priority: 0.3 },
    { url: `${SITE_URL}/cookie-policy`, lastModified, priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_CATEGORIES.map(
    (service) => ({
      url: `${SITE_URL}/servizi/${service.slug}`,
      lastModified,
      priority: 0.85,
    })
  );

  return [...staticRoutes, ...serviceRoutes];
}
