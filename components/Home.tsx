import { apps, fullShortName, image, price, type App } from "@/lib/data";
import { hasProduct, productPath } from "@/lib/pages";
import { theme } from "@/lib/themes";
import { home } from "@/content/site";

function facts(app: App) {
  if (app.status !== "live") return null;
  if (app.paidDownload) return `Paid download ${price(app, "en")}, no in-app purchases`;
  if (app.free) return "Free, with no in-app purchases";
  return `Free to start, one-time upgrade ${price(app, "en")}`;
}

function Panel({ app, eager }: { app: App; eager: boolean }) {
  const icon = image(`${app.slug}/icon.webp`);
  const screen = image(`${app.slug}/en/iphone-01.webp`);
  // "Kimariji Keiko (決まり字稽古)": the name in the other language stays on one line.
  const [first, other] = fullShortName(app).split(/ (?=\()/);
  const name = other ? <>{first} <span className="keep">{other}</span></> : first;
  const line = facts(app);
  return (
    <li className="panel" style={theme(app.slug)}>
      <div className="panel-text">
        <img className="icon" {...icon} alt="" />
        <h3>{hasProduct(app.slug) ? <a href={productPath(app, app.defaultLang)}>{name}</a> : name}</h3>
        <p className="one">{app.oneLiner}</p>
        {line && <p className="facts">{line}</p>}
      </div>
      <img className="screen" {...screen} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
    </li>
  );
}

export function Home() {
  const live = apps.filter((a) => a.status === "live");
  const coming = apps.filter((a) => a.status !== "live");
  return (
    <div className="home">
      <div className="intro">
        <h1>{home.h1}</h1>
        <p className="lead">{home.lead}</p>
      </div>
      <h2 className="shelf-title">On the App Store</h2>
      <ul className="shelf">{live.map((a, i) => <Panel key={a.slug} app={a} eager={i < 2} />)}</ul>
      {coming.length > 0 && (
        <>
          <h2 className="shelf-title">Coming to the App Store</h2>
          <ul className="shelf">{coming.map((a) => <Panel key={a.slug} app={a} eager={false} />)}</ul>
        </>
      )}
    </div>
  );
}
