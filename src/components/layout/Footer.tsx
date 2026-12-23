import { Fragment } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { getSiteDetails } from "@/lib/db/queries";
import { getMenus } from "@/lib/db/navigation";
import { getPageText } from "@/lib/db/page-text";
import { LAYOUT_TEXT_PREFIX, layoutText } from "@/content/pages/layout";

/* Organisation wording and contact details come from Admin → Site details
   (SiteContent "site.*"); the two link columns from Admin → Menus; the
   column headings from Admin → Page wording → Header and footer. */
export default async function Footer() {
  const [site, menus, layout] = await Promise.all([
    getSiteDetails(),
    getMenus(),
    getPageText(LAYOUT_TEXT_PREFIX, layoutText),
  ]);
  const text = layout.footer;
  // "Evidence. Innovation. Sustainability." → Evidence • Innovation • Sustainability
  const taglineWords = site.tagline.split(".").map((w) => w.trim()).filter(Boolean);

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            APRF
          </Link>

          <h3>{site.name}</h3>

          <p>
            {site.tagline}
          </p>

          <p className="footer-description">
            {site.description}
          </p>
        </div>

        <div className="footer-column">
          <h4>{text.exploreHeading}</h4>
          {menus.FOOTER_EXPLORE.map((link, i) => (
            <Link key={i} href={link.href}>{link.label}</Link>
          ))}
        </div>

        <div className="footer-column">
          <h4>{text.resourcesHeading}</h4>
          {menus.FOOTER_RESOURCES.map((link, i) => (
            <Link key={i} href={link.href}>{link.label}</Link>
          ))}
        </div>

        <div className="footer-column footer-contact">
          <h4>{text.contactHeading}</h4>

          <p>
            <MapPin size={16} />
            {site.address}
          </p>

          <p>
            <Phone size={16} />
            {site.phone}
          </p>

          <p>
            <Mail size={16} />
            {site.email}
          </p>

          <Link
            href={site.websiteHref}
            target="_blank"
          >
            {site.website} <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>{site.copyright}</p>

        <span>
          {taglineWords.map((word, i) => (
            <Fragment key={i}>
              {i > 0 && <> <i /> </>}
              {word}
            </Fragment>
          ))}
        </span>
      </div>
    </footer>
  );
}
