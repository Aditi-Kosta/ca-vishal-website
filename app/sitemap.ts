import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticPages = ["", "/about", "/services", "/contact"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const servicePages = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  const tools = ["/tools/hra-calculator"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  const legal = ["/privacy-policy", "/disclaimer"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "yearly" as const,
    priority: 0.2,
  }));
  return [...staticPages, ...servicePages, ...tools, ...legal];
}