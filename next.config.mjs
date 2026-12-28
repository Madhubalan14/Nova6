import { validate } from "./launch.mjs";
if (process.env.PUBLIC_RELEASE === "true") validate();
export default {
  output: "export",
  images: { unoptimized: true },
  devIndicators: false,
};
