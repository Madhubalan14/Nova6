export const dynamic = "force-static";
export default function manifest() {
  return {
    name: "Nova 6",
    short_name: "Nova 6",
    display: "standalone",
    background_color: "#ffffff",
    start_url: "/",
    theme_color: "#081B33",
    icons: [{ src: "/nova6-logo.png", sizes: "768x768", type: "image/png" }],
  };
}
