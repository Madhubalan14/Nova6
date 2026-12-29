export const dynamic = "force-static";
import { pages, origin, indexable, alternatives } from "../config/site";
export default function sitemap() {
  return ["", ...pages.map(([path]) => path)].filter(indexable).map((path) => {
    const languages = alternatives(path);
    return {
      url: origin + "/" + path,
      ...(languages ? { alternates: { languages } } : {}),
    };
  });
}
