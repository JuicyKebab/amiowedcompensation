"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Wayfind-menubalk: wordmark links, de vijf bestemmingen rechts; onder 48rem "Check" plus een Menu-uitklap.
// Het menu sluit bij elke routewissel (de layout blijft gemount bij client-navigatie).
export default function Nav({ name, items }) {
  const pathname = usePathname() || "/";
  const menu = useRef(null);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname]);
  const here = (href) => {
    const path = href.split("#")[0];
    if (!path || path === "/") return false;
    const p = pathname.replace(/\/$/, "");
    return p === path || p.startsWith(`${path}/`);
  };
  const links = (
    items.map(([href, label]) => (
      <li key={href}><Link href={href} aria-current={here(href) ? "page" : undefined}>{label}</Link></li>
    ))
  );
  return (
    <header className="wf-nav">
      <div className="wf-wrap wf-nav-in">
        <Link href="/" className="wf-mark">{name}</Link>
        <nav aria-label="Primary">
          <ul className="wf-links">{links}</ul>
        </nav>
        <Link href="/#check" className="wf-nav-check">Check</Link>
        <details className="wf-menu" ref={menu}>
          <summary>Menu</summary>
          <nav aria-label="Primary (menu)">
            <ul>{links}</ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
