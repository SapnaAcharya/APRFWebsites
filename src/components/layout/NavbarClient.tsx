// "use client";

// import { useEffect, useRef, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import {
//   ChevronDown,
//   Menu,
//   X,
//   ArrowUpRight,
//   MapPin,
//   Phone,
//   Mail,
// } from "lucide-react";
// import type { MenuLink } from "@/content/navigation";
// import type { LayoutText } from "@/content/pages/layout";

// /** Top bar details, from the admin's Site details (see Navbar.tsx). */
// export type TopBarDetails = {
//   address: string;
//   phone: string;
//   phoneHref: string;
//   email: string;
//   emailHref: string;
//   tagline: string;
// };

// /** navigation: the header menu (Admin → Menus); labels: Admin → Page wording → Header and footer. */
// export default function NavbarClient({
//   details,
//   navigation,
//   labels,
// }: {
//   details: TopBarDetails;
//   navigation: MenuLink[];
//   labels: LayoutText["header"];
// }) {
//   const [openMenu, setOpenMenu] = useState<string | null>(null);
//   const [mobileOpen, setMobileOpen] = useState(false);

//   const desktopNavRef = useRef<HTMLElement>(null);
//   const mobileNavRef = useRef<HTMLElement>(null);
//   const mobileButtonRef = useRef<HTMLButtonElement>(null);

//   const closeMenus = () => {
//     setOpenMenu(null);
//     setMobileOpen(false);
//   };

//   // While a menu is open, close it on a click or tap anywhere outside the
//   // menus, or on the Escape key (focus then returns to the menu's button).
//   useEffect(() => {
//     if (!openMenu && !mobileOpen) return;

//     const onPointerDown = (e: PointerEvent) => {
//       const target = e.target as Node;
//       const inside = [desktopNavRef, mobileNavRef, mobileButtonRef].some(
//         (ref) => ref.current?.contains(target)
//       );
//       if (!inside) {
//         setOpenMenu(null);
//         setMobileOpen(false);
//       }
//     };

//     const onKeyDown = (e: KeyboardEvent) => {
//       if (e.key !== "Escape") return;
//       if (openMenu) {
//         desktopNavRef.current
//           ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
//           ?.focus();
//         setOpenMenu(null);
//       } else {
//         setMobileOpen(false);
//         mobileButtonRef.current?.focus();
//       }
//     };

//     document.addEventListener("pointerdown", onPointerDown);
//     document.addEventListener("keydown", onKeyDown);
//     return () => {
//       document.removeEventListener("pointerdown", onPointerDown);
//       document.removeEventListener("keydown", onKeyDown);
//     };
//   }, [openMenu, mobileOpen]);

//   return (
//     <header className="site-header">

//       {/* TOP INFORMATION BAR */}
//       <div className="topbar">
//         <div className="container topbar-content">

//           <div className="topbar-contact">
//             <span>
//               <MapPin size={13} />
//               {details.address}
//             </span>

//             <a href={details.phoneHref}>
//               <Phone size={13} />
//               {details.phone}
//             </a>

//             <a href={details.emailHref}>
//               <Mail size={13} />
//               {details.email}
//             </a>
//           </div>

//           <span className="topbar-tagline">
//             {details.tagline}
//           </span>

//         </div>
//       </div>

//       {/* MAIN NAVIGATION */}
//       <div className="navbar">
//         <div className="container navbar-content">

//           {/* LOGO */}
//           <Link
//             href="/"
//             className="navbar-brand"
//             onClick={closeMenus}
//           >
//             <Image
//               src="/images/logo/aprf-logo.png"
//               alt="APRF - Apex Policy Research Foundation"
//               width={220}
//               height={80}
//             />
//           </Link>

//           {/* DESKTOP MENU */}
//           <nav ref={desktopNavRef} className="desktop-nav" aria-label="Main navigation">

//             {navigation.map((item) => (
//               <div className="nav-item" key={item.label}>

//                 {item.children ? (
//                   <button
//                     className={`nav-link ${
//                       openMenu === item.label ? "active" : ""
//                     }`}
//                     onClick={() =>
//                       setOpenMenu(
//                         openMenu === item.label ? null : item.label
//                       )
//                     }
//                     aria-expanded={openMenu === item.label}
//                     aria-haspopup="true"
//                   >
//                     {item.label}
//                     <ChevronDown size={14} />
//                   </button>
//                 ) : (
//                   <Link
//                     href={item.href}
//                     className="nav-link"
//                     onClick={closeMenus}
//                   >
//                     {item.label}
//                   </Link>
//                 )}

//                 {item.children && openMenu === item.label && (
//                   <div className="nav-dropdown">
//                     {item.children.map((child) => (
//                       <Link
//                         href={child.href}
//                         key={child.href}
//                         onClick={closeMenus}
//                       >
//                         {child.label}
//                       </Link>
//                     ))}
//                   </div>
//                 )}

//               </div>
//             ))}

//           </nav>

//           <Link
//             href="/contact"
//             className="nav-cta"
//           >
//             {labels.cta}
//             <ArrowUpRight size={16} />
//           </Link>

//           {/* MOBILE MENU BUTTON */}
//           <button
//             ref={mobileButtonRef}
//             className="mobile-menu-button"
//             onClick={() => setMobileOpen(!mobileOpen)}
//             aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
//             aria-expanded={mobileOpen}
//           >
//             {mobileOpen ? <X size={25} /> : <Menu size={25} />}
//           </button>

//         </div>
//       </div>

//       {/* MOBILE NAVIGATION */}
//       {mobileOpen && (
//         <nav ref={mobileNavRef} className="mobile-nav" aria-label="Mobile navigation">

//           {navigation.map((item) => (
//             <div className="mobile-nav-item" key={item.label}>

//               {item.children ? (
//                 <>
//                   <button
//                     onClick={() =>
//                       setOpenMenu(
//                         openMenu === item.label ? null : item.label
//                       )
//                     }
//                     aria-expanded={openMenu === item.label}
//                   >
//                     {item.label}
//                     <ChevronDown size={16} />
//                   </button>

//                   {openMenu === item.label && (
//                     <div className="mobile-dropdown">
//                       {item.children.map((child) => (
//                         <Link
//                           href={child.href}
//                           key={child.href}
//                           onClick={closeMenus}
//                         >
//                           {child.label}
//                         </Link>
//                       ))}
//                     </div>
//                   )}
//                 </>
//               ) : (
//                 <Link href={item.href} onClick={closeMenus}>
//                   {item.label}
//                 </Link>
//               )}

//             </div>
//           ))}

//           <Link
//             href="/contact"
//             className="mobile-cta"
//             onClick={closeMenus}
//           >
//             {labels.cta} <ArrowUpRight size={16} />
//           </Link>

//         </nav>
//       )}
//     </header>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import type { MenuLink } from "@/content/navigation";
import type { LayoutText } from "@/content/pages/layout";

/** Top bar details, from the admin's Site details (see Navbar.tsx). */
export type TopBarDetails = {
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  tagline: string;
};

/** navigation: the header menu (Admin → Menus); labels: Admin → Page wording → Header and footer. */
export default function NavbarClient({
  details,
  navigation,
  labels,
}: {
  details: TopBarDetails;
  navigation: MenuLink[];
  labels: LayoutText["header"];
}) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const desktopNavRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  // While a menu is open, close it on a click or tap anywhere outside the
  // menus, or on the Escape key (focus then returns to the menu's button).
  useEffect(() => {
    if (!openMenu && !mobileOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      const inside = [desktopNavRef, mobileNavRef, mobileButtonRef].some(
        (ref) => ref.current?.contains(target)
      );
      if (!inside) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openMenu) {
        desktopNavRef.current
          ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
          ?.focus();
        setOpenMenu(null);
      } else {
        setMobileOpen(false);
        mobileButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu, mobileOpen]);

  return (
    <header className="site-header">

      {/* TOP INFORMATION BAR */}
      <div className="topbar">
        <div className="container topbar-content">

          <div className="topbar-contact">
            <span>
              <MapPin size={13} />
              {details.address}
            </span>

            <a href={details.phoneHref}>
              <Phone size={13} />
              {details.phone}
            </a>

            <a href={details.emailHref}>
              <Mail size={13} />
              {details.email}
            </a>
          </div>

          <span className="topbar-tagline">
            {details.tagline}
          </span>

        </div>
      </div>

      {/* MAIN NAVIGATION */}
      <div className="navbar">
        <div className="container navbar-content">

          {/* LOGO */}
          <Link
            href="/"
            className="navbar-brand"
            onClick={closeMenus}
          >
            <Image
              src="/images/logo/aprf-logo.png"
              alt="APRF - Apex Policy Research Foundation"
              width={220}
              height={80}
            />
          </Link>

          {/* DESKTOP MENU */}
          <nav ref={desktopNavRef} className="desktop-nav" aria-label="Main navigation">

            {navigation.map((item) => (
              <div
                className="nav-item"
                key={item.label}
                // Open on mouse hover (touch devices keep using tap)
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    setOpenMenu(item.children ? item.label : null);
                  }
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") setOpenMenu(null);
                }}
                // Close when keyboard focus leaves this menu
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setOpenMenu(null);
                  }
                }}
              >

                {item.children ? (
                  <button
                    type="button"
                    className={`nav-link ${
                      openMenu === item.label ? "active" : ""
                    }`}
                    // Opens only, so a click after hovering won't close it
                    onClick={() => setOpenMenu(item.label)}
                    aria-expanded={openMenu === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown size={14} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="nav-link"
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                )}

                {item.children && openMenu === item.label && (
                  <div className="nav-dropdown">
                    {item.children.map((child) => (
                      <Link
                        href={child.href}
                        key={child.href}
                        onClick={closeMenus}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}

              </div>
            ))}

          </nav>

          <Link
            href="/contact"
            className="nav-cta"
          >
            {labels.cta}
            <ArrowUpRight size={16} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            ref={mobileButtonRef}
            className="mobile-menu-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav ref={mobileNavRef} className="mobile-nav" aria-label="Mobile navigation">

          {navigation.map((item) => (
            <div className="mobile-nav-item" key={item.label}>

              {item.children ? (
                <>
                  <button
                    onClick={() =>
                      setOpenMenu(
                        openMenu === item.label ? null : item.label
                      )
                    }
                    aria-expanded={openMenu === item.label}
                  >
                    {item.label}
                    <ChevronDown size={16} />
                  </button>

                  {openMenu === item.label && (
                    <div className="mobile-dropdown">
                      {item.children.map((child) => (
                        <Link
                          href={child.href}
                          key={child.href}
                          onClick={closeMenus}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link href={item.href} onClick={closeMenus}>
                  {item.label}
                </Link>
              )}

            </div>
          ))}

          <Link
            href="/contact"
            className="mobile-cta"
            onClick={closeMenus}
          >
            {labels.cta} <ArrowUpRight size={16} />
          </Link>

        </nav>
      )}
    </header>
  );
}