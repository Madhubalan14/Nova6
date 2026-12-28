import { released, origin } from "../config/site";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: released
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: origin + "/sitemap.xml",
  };
}
