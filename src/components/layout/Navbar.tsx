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

const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Introduction", href: "/about#introduction" },
      { label: "Vision", href: "/about#vision" },
      { label: "Mission", href: "/about#mission" },
      { label: "Core Pillars", href: "/about#core-pillars" },
      { label: "Institutional Values", href: "/about#values" },
      { label: "Key Objectives", href: "/about#objectives" },
      { label: "Advisory Board", href: "/about#advisory-board" },
      { label: "Team of Experts", href: "/about#team" },
    ],
  },
  {
    label: "Policy Research",
    href: "/policy-research",
    children: [
      {
        label: "Economic Policy Research",
        href: "/policy-research/economic",
      },
      {
        label: "Social Policy Research",
        href: "/policy-research/social",
      },
      {
        label: "Environmental Policy Research",
        href: "/policy-research/environmental",
      },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "Ongoing Projects", href: "/projects/ongoing" },
      { label: "Completed Projects", href: "/projects/completed" },
    ],
  },
  {
    label: "Publications",
    href: "/publications",
    children: [
      { label: "Policy Briefs", href: "/publications/policy-briefs" },
      { label: "Research Article", href: "/publications/research-articles" },
      { label: "Research Journal", href: "/publications/research-journals" },
      { label: "Research Reports", href: "/publications/research-reports" },
      { label: "APRF Bulletin", href: "/publications/aprf-bulletin" },
      {
        label: "Policy Recommendations",
        href: "/publications/policy-recommendations",
      },
      { label: "Opinions and Views", href: "/publications/opinions-and-views" },
      { label: "Perspective Papers", href: "/publications/perspectives" },
      { label: "Review Papers", href: "/publications/review-papers" },
      { label: "Study Reports", href: "/publications/study-reports-and-blogs" },
      { label: "Blogs", href: "/publications/blogs" },
    ],
  },
  {
    label: "Events",
    href: "/events",
    children: [
      { label: "Upcoming Events", href: "/events/upcoming" },
      { label: "Past Events", href: "/events/past" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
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
              Shantinagar, Kathmandu, Nepal
            </span>

            <a href="tel:+97714516444">
              <Phone size={13} />
              +977 – 1 – 4516444
            </a>

            <a href="mailto:info@aprfnepal.org">
              <Mail size={13} />
              info@aprfnepal.org
            </a>
          </div>

          <span className="topbar-tagline">
            Evidence. Innovation. Sustainability.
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
              <div className="nav-item" key={item.label}>

                {item.children ? (
                  <button
                    className={`nav-link ${
                      openMenu === item.label ? "active" : ""
                    }`}
                    onClick={() =>
                      setOpenMenu(
                        openMenu === item.label ? null : item.label
                      )
                    }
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
            Get Involved
            <ArrowUpRight size={16} />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            ref={mobileButtonRef}
            className="mobile-menu-button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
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
            Get Involved <ArrowUpRight size={16} />
          </Link>

        </nav>
      )}
    </header>
  );
}
