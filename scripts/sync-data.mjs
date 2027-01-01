// Reads the private fact file and writes only what the public site may contain.
// Without the private file (for example in CI) the committed copy is used as is.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const source = new URL("../../data/apps.json", import.meta.url);
const target = new URL("../data/public-apps.json", import.meta.url);

if (!existsSync(source)) {
  if (!existsSync(target)) throw new Error("data/public-apps.json is missing");
  console.log("sync-data: private source not present, using the committed public data");
  process.exit(0);
}

const raw = JSON.parse(readFileSync(source, "utf8"));
const PUBLIC_LEVELS = new Set(["A", "B"]);
const PUBLIC_STATUS = new Set(["live", "in_review", "pre_release"]);

const apps = raw.apps
  .filter((a) => PUBLIC_LEVELS.has(a.publishLevel) && PUBLIC_STATUS.has(a.status))
  .map((a) => {
    const live = a.status === "live";
    return {
      slug: a.slug,
      status: a.status,
      names: a.names,
      romanName: a.romanName ?? null,
      oneLiner: a.oneLiner,
      storeUrl: live ? (a.storeUrl ?? a.storeUrlWhenLive) : null,
      version: live ? a.version : null,
      minIOS: a.minIOS,
      devices: a.devices,
      schemaApplicationCategory: a.schemaApplicationCategory,
      defaultLang: a.defaultLang,
      siteLangs: a.siteLangs,
      appLangs: a.appLangs ?? a.siteLangs,
      price: a.price.known,
      free: a.iap === null && !a.price.paidDownload,
      ...(a.price.paidDownload && { paidDownload: true }),
      familySharing: a.iap?.familySharing ?? null,
      limitCount: a.limits.length,
      trademarks: a.trademarks,
    };
  });

const { developerPage, contactEmail, domain, legacyHost, displayName, storeSellerName } = raw.developer;
const out = {
  checkedAt: raw.checkedAt,
  developer: { displayName, storeSellerName, siteName: "Enci Works", developerPage, contactEmail, domain, legacyHost },
  otherApps: raw.otherApps.map(({ name, site }) => ({ name, site })),
  apps,
};
writeFileSync(target, JSON.stringify(out, null, 2) + "\n");
console.log(`sync-data: ${apps.length} public apps (${apps.map((a) => a.slug).join(", ")})`);
