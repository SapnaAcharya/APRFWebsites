"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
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
/** The page part of a menu link ("/about#vision" -> "/about"). */
const pagePath = (href: string) => href.split("#")[0].split("?")[0] || "/";

/** True when the current page belongs to this menu item (or one of its children). */
function isCurrent(item: MenuLink, pathname: string): boolean {
  const own = [item, ...(item.children ?? [])].map((link) => pagePath(link.href));
  return own.some((path) => (path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(path + "/")));
}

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
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  // Sliding highlight behind the link under the pointer (desktop).
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const pathname = usePathname();

  const desktopNavRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 160);
  }, [cancelClose]);

  const closeMenus = () => {
    cancelClose();
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
    setPill(null);
  };

  useEffect(() => () => cancelClose(), [cancelClose]);

  const movePill = (el: HTMLElement | null) => {
    setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
  };

  // Header shrinks and gains a soft shadow once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile panel: stop the page scrolling behind it, and close it when the
  // window grows to the desktop layout.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const wide = window.matchMedia("(min-width: 851px)");
    const onChange = () => {
      if (wide.matches) setMobileOpen(false);
    };
    wide.addEventListener("change", onChange);
    return () => {
      wide.removeEventListener("change", onChange);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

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
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>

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
          <nav
            ref={desktopNavRef}
            className="desktop-nav"
            aria-label="Main navigation"
            onMouseLeave={() => setPill(null)}
          >

            <span
              className={`nav-pill ${pill ? "is-visible" : ""}`}
              style={pill ? { transform: `translateX(${pill.x}px)`, width: pill.w } : undefined}
              aria-hidden="true"
            />

            {navigation.map((item) => (
              <div
                className={`nav-item ${openMenu === item.label ? "is-open" : ""}`}
                key={item.label}
                onMouseEnter={(event) => {
                  movePill(event.currentTarget);
                  cancelClose();
                  if (item.children?.length) setOpenMenu(item.label);
                }}
                onMouseLeave={scheduleClose}
                onFocus={(event) => {
                  movePill(event.currentTarget);
                  cancelClose();
                  if (item.children?.length) setOpenMenu(item.label);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    scheduleClose();
                  }
                }}
              >

                {item.children ? (
                  <button
                    className={`nav-link ${
                      openMenu === item.label ? "active" : ""
                    } ${isCurrent(item, pathname) ? "is-current" : ""}`}
                    onClick={() =>
                      setOpenMenu((current) => current === item.label ? null : item.label)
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
                    className={`nav-link ${isCurrent(item, pathname) ? "is-current" : ""}`}
                    aria-current={isCurrent(item, pathname) ? "page" : undefined}
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                )}

                {item.children && (
                  <div className="nav-dropdown" aria-hidden={openMenu !== item.label}>
                    {item.children.map((child, index) => (
                      <Link
                        href={child.href}
                        key={child.href}
                        style={{ "--i": index } as React.CSSProperties}
                        tabIndex={openMenu === item.label ? 0 : -1}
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
            className={`mobile-menu-button ${mobileOpen ? "is-open" : ""}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
            aria-expanded={mobileOpen}
          >
            <span className="burger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

        </div>
      </div>

      {/* MOBILE NAVIGATION: always in the page so it can slide; hidden and unreachable while closed */}
      <div
        className={`nav-backdrop ${mobileOpen ? "is-open" : ""}`}
        onClick={closeMenus}
        aria-hidden="true"
      />
      <nav
        ref={mobileNavRef}
        className={`mobile-nav ${mobileOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        inert={!mobileOpen}
      >

        {navigation.map((item, index) => (
          <div
            className={`mobile-nav-item ${mobileSection === item.label ? "is-open" : ""}`}
            style={{ "--i": index } as React.CSSProperties}
            key={item.label}
          >

            {item.children ? (
              <>
                <button
                  className={isCurrent(item, pathname) ? "is-current" : undefined}
                  onClick={() =>
                    setMobileSection((current) => (current === item.label ? null : item.label))
                  }
                  aria-expanded={mobileSection === item.label}
                >
                  {item.label}
                  <ChevronDown size={16} />
                </button>

                <div className="mobile-dropdown-wrap">
                  <div className="mobile-dropdown">
                    {item.children.map((child) => (
                      <Link
                        href={child.href}
                        key={child.href}
                        tabIndex={mobileSection === item.label ? 0 : -1}
                        onClick={closeMenus}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <Link
                href={item.href}
                className={isCurrent(item, pathname) ? "is-current" : undefined}
                aria-current={isCurrent(item, pathname) ? "page" : undefined}
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            )}

          </div>
        ))}

        <Link
          href="/contact"
          className="mobile-cta"
          style={{ "--i": navigation.length } as React.CSSProperties}
          onClick={closeMenus}
        >
          {labels.cta} <ArrowUpRight size={16} />
        </Link>

      </nav>
    </header>
  );
}
