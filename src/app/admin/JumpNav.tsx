"use client";

import type { MouseEvent, ReactNode } from "react";

/**
 * "Jump to a section" links. A target that is a folded section (<details>)
 * is opened, so the link always lands on something the admin can edit.
 */
export default function JumpNav({ label, children }: { label: string; children: ReactNode }) {
  function open(event: MouseEvent<HTMLElement>) {
    const link = (event.target as HTMLElement).closest("a");
    const id = link?.getAttribute("href")?.replace(/^#/, "");
    const target = id ? document.getElementById(id) : null;
    if (target instanceof HTMLDetailsElement) target.open = true;
  }

  return (
    <nav className="admin-jump" aria-label={label} onClick={open}>
      <span className="admin-jump-label" aria-hidden="true">Jump to</span>
      {children}
    </nav>
  );
}
