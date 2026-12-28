export const dynamic="force-static";
import { pages, origin, posts } from "../config/site";
export default function sitemap() {
  return [
    "",
    ...pages.map((r) => r[0]).filter((p) => !p.startsWith("blog/")),
    ...pages
      .filter((r) =>
        posts.some(
          (p) => p.status === "published" && r[0] === "blog/" + p.slug,
        ),
      )
      .map((r) => r[0]),
  ].map((p) => ({ url: origin + "/" + p }));
}
