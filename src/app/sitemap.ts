import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { getAllVehiclesForAdmin } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const vehicles = await getAllVehiclesForAdmin();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/inventory`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const vehicleRoutes: MetadataRoute.Sitemap = vehicles.map((vehicle) => ({
    url: `${siteConfig.url}/vehicles/${vehicle.slug}`,
    lastModified: new Date(vehicle.updated_at ?? vehicle.created_at),
    changeFrequency: "weekly",
    priority: vehicle.is_featured ? 0.8 : 0.6,
  }));

  return [...staticRoutes, ...vehicleRoutes];
}
