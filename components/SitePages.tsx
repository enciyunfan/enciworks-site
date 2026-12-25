import { apps, longDate, shortName } from "@/lib/data";
import { hasLegal } from "@/lib/pages";
import { about, SITE_UPDATED, sitePrivacy, supportHub, terms } from "@/content/site";
import { Blocks, Text } from "./Text";

const updated = longDate(SITE_UPDATED, "en");

function AppLinks({ to }: { to: "privacy" | "support" }) {
  return (
    <ul className="app-links">
      {apps.filter((a) => hasLegal(a.slug)).map((a) => (
        <li key={a.slug}><a href={`/${a.slug}/${to}/`}>{shortName(a)} {to === "privacy" ? "privacy policy" : "support"}</a></li>
      ))}
    </ul>
  );
}

export const About = () => (
  <div className="text-page"><h1>{about.h1}</h1><Blocks blocks={about.blocks} /></div>
);

export const SupportHub = () => (
  <div className="text-page">
    <h1>{supportHub.h1}</h1>
    <p className="lead"><Text>{supportHub.lead}</Text></p>
    <section><h2>Help for each app</h2><AppLinks to="support" /></section>
    <Blocks blocks={supportHub.blocks} />
  </div>
);

export const SitePrivacy = () => (
  <div className="text-page">
    <h1>{sitePrivacy.h1}</h1>
    <p className="note">Last updated {updated}.</p>
    <p className="lead">{sitePrivacy.intro}</p>
    <AppLinks to="privacy" />
    <Blocks blocks={sitePrivacy.blocks} />
  </div>
);

export const Terms = () => (
  <div className="text-page">
    <h1>{terms.h1}</h1>
    <p className="note">Last updated {updated}.</p>
    <Blocks blocks={terms.blocks} />
  </div>
);
