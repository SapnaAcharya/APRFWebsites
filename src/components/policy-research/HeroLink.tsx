import Link from "next/link";
import type { ReactNode } from "react";

/*
 * A button link in a Policy Research hero, whose destination is set in
 * Admin → Policy Research → Hero management (checked by checkHeroLink):
 * a section of the page (#name) or an outside address (https://, mailto:)
 * is a plain <a>, a page of this site goes through next/link. The defaults
 * render exactly as before: <a href="#…-overview"> and <Link href="/contact">.
 */
export default function HeroLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  const external = /^https:\/\//i.test(href);
  return (
    <a href={href} className={className} {...(external ? { rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
