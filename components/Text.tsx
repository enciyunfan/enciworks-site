import { Fragment } from "react";
import type { Block } from "@/content/types";
import { ORIGIN } from "@/lib/data";

const TOKEN = /(`[^`]+`|https:\/\/[^\s)）]*[^\s.,;)）。，]|[\w.]+@[\w.]+\w)/g;

/** Turns plain addresses in copy into links and `backticks` into code. */
export function Text({ children }: { children: string }) {
  return (
    <>
      {children.split(TOKEN).map((part, i) =>
        i % 2 === 0 ? <Fragment key={i}>{part}</Fragment>
          : part.startsWith("`") ? <code key={i} translate="no">{part.slice(1, -1)}</code>
          : part.includes("@") ? <a key={i} href={`mailto:${part}`}>{part}</a>
          : <a key={i} href={part.startsWith(`${ORIGIN}/`) ? part.slice(ORIGIN.length) : part}>{part.replace("https://", "").replace(/\/$/, "")}</a>)}
    </>
  );
}

export function Blocks({ blocks, level = 2 }: { blocks: Block[]; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <>
      {blocks.map((b) => (
        <section key={b.h}>
          <H>{b.h}</H>
          {b.p?.map((t) => <p key={t}><Text>{t}</Text></p>)}
          {b.code && <pre tabIndex={0} translate="no"><code>{b.code}</code></pre>}
          {b.table && (
            <div className="table-scroll" tabIndex={0} role="group" aria-label={b.h}>
              {/* The roles keep it a table for screen readers when CSS stacks the cells. */}
              <table role="table" className={b.table.stack ? "stack" : undefined}>
                <thead role="rowgroup"><tr role="row">{b.table.head.map((h) => <th key={h} role="columnheader" scope="col">{h}</th>)}</tr></thead>
                <tbody role="rowgroup">{b.table.rows.map(([first, ...rest]) => (
                  <tr key={first} role="row"><th role="rowheader" scope="row"><Text>{first}</Text></th>{rest.map((c, i) => (
                    <td key={i} role="cell" data-label={b.table!.head[i + 1]}><Text>{c}</Text></td>
                  ))}</tr>
                ))}</tbody>
              </table>
            </div>
          )}
          {b.ul && <ul>{b.ul.map((t) => <li key={t}><Text>{t}</Text></li>)}</ul>}
          {b.ol && <ol>{b.ol.map((t) => <li key={t}><Text>{t}</Text></li>)}</ol>}
          {b.after?.map((t) => <p key={t}><Text>{t}</Text></p>)}
          {b.file && <p><a href={b.file.href} download>{b.file.label}</a></p>}
        </section>
      ))}
    </>
  );
}
