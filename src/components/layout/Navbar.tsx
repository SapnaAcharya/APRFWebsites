import { getSiteDetails } from "@/lib/db/queries";
import { getMenus } from "@/lib/db/navigation";
import { getPageText } from "@/lib/db/page-text";
import { LAYOUT_TEXT_PREFIX, layoutText } from "@/content/pages/layout";
import NavbarClient from "./NavbarClient";

/**
 * Site header: loads the contact details for the top bar (edited in
 * Admin → Site details) and the header menu (Admin → Menus) and hands
 * them to the interactive menu.
 */
export default async function Navbar() {
  const [site, menus, text] = await Promise.all([
    getSiteDetails(),
    getMenus(),
    getPageText(LAYOUT_TEXT_PREFIX, layoutText),
  ]);

  return (
    <NavbarClient
      navigation={menus.HEADER}
      labels={text.header}
      details={{
        address: site.address,
        phone: site.phone,
        phoneHref: site.phoneHref,
        email: site.email,
        emailHref: site.emailHref,
        tagline: site.tagline,
      }}
    />
  );
}
