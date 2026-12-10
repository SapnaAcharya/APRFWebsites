import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/**
 * One button style for the whole site (it is a link, as nearly every
 * button on this site goes to another page or section).
 *
 *   <Button href="/contact">Contact us</Button>                 // green
 *   <Button href="/about" variant="secondary">Learn more</Button>
 *   <Button href="#more" variant="ghost">On dark backgrounds</Button>
 *
 * The arrow is added automatically: ↗ for other pages, → for links
 * within the page. Pass arrow={false} to hide it.
 * Styles: .ui-button in src/app/design-system.css.
 */
export default function Button({
  href,
  children,
  variant = "primary",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  arrow?: boolean;
}) {
  const inPage = href.startsWith("#");
  const Icon = inPage ? ArrowRight : ArrowUpRight;
  return (
    <Link href={href} className={`ui-button is-${variant}`}>
      {children}
      {arrow && <Icon size={16} aria-hidden="true" />}
    </Link>
  );
}
