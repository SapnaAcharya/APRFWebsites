"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ChevronDown, ExternalLink, FileText, LogOut, Menu, UserCircle } from "lucide-react";
import { logout } from "./actions";

import { ADMIN_ICONS as ICONS } from "./icons";

type NavItem = { href: string; label: string; icon: string; planned?: boolean; badge?: { count: number; kind: "new" | "draft" } };
export type AdminNavGroup = { title: string; items: NavItem[] };

/* ------------------------------------------------------------------ */
/* Shared state: the drawer (phones) and the compact rail (wide        */
/* screens, the admin's saved choice). The header's menu button and    */
/* the sidebar both read it.                                           */
/* ------------------------------------------------------------------ */
const STORE_KEY = "aprf-admin-nav";
const WIDE = "(min-width: 961px)";
const listeners = new Set<() => void>();
let drawerOpen = false;
const notify = () => listeners.forEach((l) => l());

function isCompact() {
  try {
    return localStorage.getItem(STORE_KEY) === "compact";
  } catch {
    return false;
  }
}
function setCompact(value: boolean) {
  try {
    localStorage.setItem(STORE_KEY, value ? "compact" : "full");
  } catch {
    /* private mode: nothing to save */
  }
  notify();
}
function setDrawer(value: boolean) {
  drawerOpen = value;
  notify();
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  window.addEventListener("storage", l);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", l);
  };
};
const useCompact = () => useSyncExternalStore(subscribe, isCompact, () => false);
const useDrawer = () => useSyncExternalStore(subscribe, () => drawerOpen, () => false);

function badgeLabel(badge: NonNullable<NavItem["badge"]>) {
  return badge.kind === "new" ? `${badge.count} new` : `${badge.count} draft${badge.count === 1 ? "" : "s"}`;
}

/** The header's menu button: opens the drawer on phones, folds the sidebar to icons on wide screens. */
export function MenuToggle() {
  const compact = useCompact();
  const open = useDrawer();
  const toggle = () => (window.matchMedia(WIDE).matches ? setCompact(!compact) : setDrawer(!open));
  return (
    <button
      type="button"
      className="admin-menu-toggle"
      aria-controls="admin-sidebar"
      aria-expanded={open || undefined}
      aria-pressed={compact}
      onClick={toggle}
    >
      <Menu size={22} aria-hidden="true" />
      <span className="sr-only">Show or hide the menu</span>
    </button>
  );
}

/** The admin's name in the header, with a small menu: account, website, sign out. */
export function UserMenu({ name, role, initials }: { name: string; role: string; initials: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div className="admin-usermenu" ref={ref}>
      <button type="button" className="admin-usermenu-button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        <span className="admin-avatar" aria-hidden="true">{initials}</span>
        <span className="admin-usermenu-name">
          <strong>{name}</strong>
          <small>{role}</small>
        </span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <div id={id} className="admin-usermenu-list" hidden={!open}>
        <Link href="/admin/account" onClick={() => setOpen(false)}>
          <UserCircle size={16} aria-hidden="true" /> My account
        </Link>
        <a href="/" target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} aria-hidden="true" /> View website<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <form action={logout}>
          <button type="submit">
            <LogOut size={16} aria-hidden="true" /> Sign out
          </button>
        </form>
      </div>
    </div>
  );
}

/**
 * The admin sidebar: logo, Dashboard, then groups that fold open and shut.
 * On wide screens it is always shown, full or as an icon rail; on phones
 * and small tablets it slides in from the header's menu button.
 */
export default function AdminNav({ groups, current }: { groups: AdminNavGroup[]; current: string }) {
  const open = useDrawer();
  const compact = useCompact();
  const [shut, setShut] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const link = (item: NavItem) => {
    const Icon = ICONS[item.icon] ?? FileText;
    if (item.planned) {
      return (
        <li key={item.href}>
          <span className="admin-nav-link is-planned" data-label={`${item.label} (coming soon)`} aria-disabled="true">
            <Icon size={18} aria-hidden="true" />
            <span className="admin-nav-text">{item.label}</span>
            <span className="admin-nav-soon">Soon</span>
          </span>
        </li>
      );
    }
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          className="admin-nav-link"
          data-label={item.label}
          aria-current={item.href === current ? "page" : undefined}
          onClick={() => setDrawer(false)}
        >
          <Icon size={18} aria-hidden="true" />
          <span className="admin-nav-text">{item.label}</span>
          {item.badge && (
            <span className={`admin-nav-badge is-${item.badge.kind}`}>
              <span aria-hidden="true">{item.badge.count}</span>
              <span className="sr-only">, {badgeLabel(item.badge)}</span>
            </span>
          )}
        </Link>
      </li>
    );
  };

  const [top, ...rest] = groups;

  return (
    <>
      <aside
        id="admin-sidebar"
        className={`admin-sidebar${open ? " is-open" : ""}${compact ? " is-compact" : ""}`}
        aria-label="Admin sections"
      >
        <Link href="/admin" className="admin-sidebar-brand" data-label="Dashboard" onClick={() => setDrawer(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a small fixed logo */}
          <img src="/images/logo/aprf-logo-admin.webp" alt="APRF, Apex Policy Research Foundation" width={180} height={100} className="admin-sidebar-logo-full" />
          <span className="admin-sidebar-logo-mark" aria-hidden="true">A</span>
        </Link>

        <nav aria-label="Admin" className="admin-nav-main">
          <ul className="admin-nav-top">{top.items.map(link)}</ul>
          {rest.map((group) => {
            const gid = `nav-${group.title.replace(/\W+/g, "-").toLowerCase()}`;
            const isShut = !compact && shut[group.title] && !group.items.some((i) => i.href === current);
            return (
              <div key={group.title} className="admin-nav-group">
                <button
                  type="button"
                  className="admin-nav-title"
                  aria-expanded={!isShut}
                  aria-controls={gid}
                  onClick={() => setShut((s) => ({ ...s, [group.title]: !isShut }))}
                >
                  <span className="admin-nav-text">{group.title}</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                <ul id={gid} hidden={isShut}>{group.items.map(link)}</ul>
              </div>
            );
          })}
        </nav>

        <form action={logout} className="admin-sidebar-foot">
          <button type="submit" className="admin-nav-link" data-label="Sign out">
            <LogOut size={18} aria-hidden="true" />
            <span className="admin-nav-text">Sign out</span>
          </button>
        </form>
      </aside>
      {open && <button type="button" className="admin-scrim" aria-label="Close menu" onClick={() => setDrawer(false)} />}
    </>
  );
}
