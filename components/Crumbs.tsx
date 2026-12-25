import { crumbs, type Page } from "@/lib/pages";
import { ui } from "@/content/ui";

export function Crumbs({ page }: { page: Page }) {
  const trail = crumbs(page);
  if (!trail.length) return null;
  return (
    <nav className="crumbs" aria-label={ui[page.lang].crumbs}>
      <ol>{trail.map((c) => <li key={c.name}>{c.path ? <a href={c.path}>{c.name}</a> : <span aria-current="page">{c.name}</span>}</li>)}</ol>
    </nav>
  );
}
