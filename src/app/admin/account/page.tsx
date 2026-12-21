import { Suspense } from "react";
import { KeyRound, UserRound } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { prisma } from "@/app/lib/prisma";
import AdminShell from "../AdminShell";
import Field from "../Field";
import SaveForm from "../SaveForm";
import PageHeader from "../PageHeader";
import PasswordField from "../PasswordField";
import { SideFacts } from "../EditorLayout";
import { changeMyPassword, saveMyName } from "../account-actions";

export const metadata = { title: "My account" };

export default function AccountPage() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Account />
    </Suspense>
  );
}

const dateTime = (d: Date | null) =>
  d ? d.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kathmandu" }) : "";

async function Account() {
  const admin = await requireAdmin();
  const row = await prisma.admin.findUnique({
    where: { id: admin.id },
    select: { createdAt: true, lastLoginAt: true, _count: { select: { sessions: true } } },
  });
  const devices = row?._count.sessions ?? 0;
  const role = admin.role === "SUPER_ADMIN" ? "Super admin" : "Editor";
  const initials =
    admin.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase() || "A";

  return (
    <AdminShell admin={admin} current="/admin/account">
      <PageHeader title="My Account" lead="Your name and password for this admin area." />

      <div className="admin-account">
        <section className="admin-panel-card admin-account-profile" aria-labelledby="profile-title">
          <div className="admin-account-hero">
            <span className="admin-account-avatar" aria-hidden="true">
              {initials}
            </span>
            <div>
              <h2 id="profile-title">{admin.name}</h2>
              <p>{admin.email}</p>
              <span className={`admin-role-pill${admin.role === "SUPER_ADMIN" ? " is-super" : ""}`}>{role}</span>
            </div>
          </div>
          <SideFacts
            items={[
              ["Last sign-in", dateTime(row?.lastLoginAt ?? null)],
              ["Account created", dateTime(row?.createdAt ?? null)],
              ["Signed in on", `${devices} device${devices === 1 ? "" : "s"}`],
            ]}
          />
        </section>

        <div className="admin-account-forms">
          <section className="admin-panel-card admin-editor-card" aria-labelledby="name-title">
            <h2 id="name-title">
              <UserRound size={18} aria-hidden="true" /> Your name
            </h2>
            <p className="admin-card-sub">Shown in the admin and in the list of recent changes. Your email is your sign-in and cannot be changed here.</p>
            <SaveForm action={saveMyName} submitLabel="Save name">
              <Field id="account-name" name="name" label="Your name" kind="text" value={admin.name} required />
            </SaveForm>
          </section>

          <section className="admin-panel-card admin-editor-card" aria-labelledby="password-title">
            <h2 id="password-title">
              <KeyRound size={18} aria-hidden="true" /> Change password
            </h2>
            <p className="admin-card-sub">
              Use at least 12 characters. A few unrelated words with a number is easy to remember and hard to guess.
              Changing it signs you out on other devices.
            </p>
            <SaveForm action={changeMyPassword} submitLabel="Change password">
              <PasswordField id="current-password" name="current" label="Current password" autoComplete="current-password" />
              <div className="admin-field-row">
                <PasswordField id="new-password" name="password" label="New password" autoComplete="new-password" help="At least 12 characters." />
                <PasswordField id="confirm-password" name="confirm" label="New password again" autoComplete="new-password" />
              </div>
            </SaveForm>
          </section>
        </div>
      </div>
    </AdminShell>
  );
}
