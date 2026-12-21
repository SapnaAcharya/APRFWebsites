"use client";

import { startTransition, useActionState, type FormEvent, type ReactNode } from "react";
import type { SaveState } from "./content-actions";

/**
 * A form that saves through a server action and shows the result.
 * It submits with onSubmit instead of the form `action` prop, because React
 * resets a form after an action submit: on a validation error that would
 * throw away what the editor typed.
 */
export default function SaveForm({
  action,
  children,
  submitLabel = "Save",
  className = "",
}: {
  action: (state: SaveState, formData: FormData) => Promise<SaveState>;
  children: ReactNode;
  submitLabel?: string;
  className?: string;
}) {
  const [state, dispatch, pending] = useActionState(action, undefined);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => dispatch(data));
  };

  return (
    <form onSubmit={onSubmit} className={`admin-form ${className}`}>
      {children}
      <div className="admin-form-actions">
        <button type="submit" className="admin-button" disabled={pending}>
          {pending ? "Saving…" : submitLabel}
        </button>
        <p className="admin-status" role="status" aria-live="polite">
          {!pending && state?.error && <span className="admin-error">{state.error}</span>}
          {!pending && state?.ok && <span className="admin-saved">{state.message}</span>}
        </p>
      </div>
    </form>
  );
}
