import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sasmira.org";
  const routes = [
    "",
    "/about",
    "/management",
    "/research",
    "/testing",
    "/education",
    "/publications",
    "/events",
    "/careers",
    "/faq",
    "/contact",
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
