"use client";

function Item({ q, a }) {
  return (
    <details className="accItem">
      <summary className="accQ">{q}</summary>
      <div className="accA muted">{a}</div>
    </details>
  );
}

export function Accordion({ items }) {
  return (
    <div className="acc">
      {items.map((it) => (
        <Item key={it.q} q={it.q} a={it.a} />
      ))}
    </div>
  );
}


