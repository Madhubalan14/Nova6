import { origin, pages, indexable } from "../config/site";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules:
      process.env.NODE_ENV === "production"
        ? { userAgent: "*", allow: "/" }
        : { userAgent: "*", disallow: "/" },
    sitemap:
      indexable("") || pages.some(([path]) => indexable(path))
        ? origin + "/sitemap.xml"
        : undefined,
  };
}
