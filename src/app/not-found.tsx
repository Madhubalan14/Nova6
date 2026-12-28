import StaticLink from "../components/StaticLink";
import { House } from "lucide-react";
export default function Missing() {
  return (
    <section className="wrap">
      <h1>Page not found</h1>
      <StaticLink href="/">
        <House size={17} /> Return to Nova 6
      </StaticLink>
    </section>
  );
}
