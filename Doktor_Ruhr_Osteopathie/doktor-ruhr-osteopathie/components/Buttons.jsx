import Link from "next/link";

export function ButtonLink({ href, children, variant = "default" }) {
  const cls = variant === "primary" ? "btn btnPrimary" : "btn";
  const external = String(href).startsWith("tel:") || String(href).startsWith("http");
  if (external) return <a className={cls} href={href}>{children}</a>;
  return <Link className={cls} href={href}>{children}</Link>;
}


