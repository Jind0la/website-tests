import Image from "next/image";
import Link from "next/link";

function TileBody({ title, desc }) {
  return (
    <div className="tileBody">
      <h3 className="tileTitle">{title}</h3>
      <p className="tileText">{desc}</p>
      <span className="tileLink">Mehr erfahren →</span>
    </div>
  );
}

export function Tiles({ items }) {
  return (
    <div className="grid3">
      {items.map((it) => (
        <Link key={it.href} className="card tile" href={it.href}>
          <Image
            className="tileImg"
            alt={it.title}
            src={it.image}
            width={900}
            height={600}
          />
          <TileBody title={it.title} desc={it.desc} />
        </Link>
      ))}
    </div>
  );
}


