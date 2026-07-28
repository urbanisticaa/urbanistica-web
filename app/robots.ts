import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },

    sitemap: "https://urbanistica.wtf/sitemap.xml",

    host: "https://urbanistica.wtf",
  };
}