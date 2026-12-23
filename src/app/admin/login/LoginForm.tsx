"use client";

import { useActionState } from "react";
import { login, type LoginState } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, undefined);

  return (
    <form action={action} className="admin-form" noValidate>
      <label htmlFor="admin-email">Email</label>
      <input
        id="admin-email"
        name="email"
        type="email"
        autoComplete="username"
        required
        defaultValue={state?.email ?? ""}
        aria-invalid={state?.error ? true : undefined}
        aria-describedby={state?.error ? "admin-login-error" : undefined}
      />

      <label htmlFor="admin-password">Password</label>
      <input
        id="admin-password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        aria-invalid={state?.error ? true : undefined}
        aria-describedby={state?.error ? "admin-login-error" : undefined}
      />

      {state?.error && (
        <p id="admin-login-error" className="admin-error" role="alert">
          {state.error}
        </p>
      )}

      <button type="submit" className="admin-button" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
