import info from "./src/config/compliance.json" with { type: "json" };
import fees from "./src/config/pricing.json" with { type: "json" };
import rows from "./src/config/pages.json" with { type: "json" };
import regions from "./src/content/regions.json" with { type: "json" };
export function validate() {
  const missing = [
    "approved",
    "legalName",
    "SEBI",
    "address",
    "email",
    "complianceOfficer",
    "grievanceOfficer",
    "grievanceEmail",
  ].filter((k) => !info[k]);
  if (!info.approvedRoutes.length) missing.push("approvedRoutes");
  for (const path of info.approvedRoutes) {
    if (
      path !== "/" &&
      !regions.some((r) => r.path === path) &&
      !rows.some(([key]) => key === path)
    )
      missing.push("unknown route " + path);
    if (path.startsWith("pricing") && Object.values(fees).some((v) => !v))
      missing.push("approved tariff");
  }
  for (const link of [info.onboarding, ...Object.values(info.social)])
    if (link && !/^https:\/\//.test(link)) missing.push("secure URL");
  if (missing.length)
    throw Error("Release blocked: " + [...new Set(missing)].join(", "));
}
if (process.argv[1]?.endsWith("launch.mjs")) validate();
