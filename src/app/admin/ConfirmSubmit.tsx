"use client";

import type { ReactNode } from "react";

/** A submit button that asks for confirmation first (e.g. before deleting). */
export default function ConfirmSubmit({
  question,
  className,
  children,
}: {
  question: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(event) => {
        if (!window.confirm(question)) event.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
