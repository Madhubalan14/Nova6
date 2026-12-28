import type { ComponentProps } from "react";

// Use a full document request: the export host serves HTML, not an RSC server.
export default function StaticLink(props: ComponentProps<"a">) {
  return <a {...props} />;
}
