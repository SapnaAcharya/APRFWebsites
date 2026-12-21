import { Suspense } from "react";
import { requireSuperAdmin } from "@/lib/auth/session";
import { prisma } from "@/app/lib/prisma";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import { StatusPill } from "../ListParts";
import Field from "../Field";
import SaveForm from "../SaveForm";
import PasswordField from "../PasswordField";
import ConfirmSubmit from "../ConfirmSubmit";
import { addAdmin, resetAdminPassword, setAdminActive, setAdminRole } from "../account-actions";

export const metadata = { title: "Users & Roles" };

export default function UsersPage() {
  return <Suspense fallback={<p className="admin-loading">Loading…</p>}><Users /></Suspense>;
}

const date = (d: Date | null) =>
  d ? d.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kathmandu" }) : "Never";

async function Users() {
  const admin = await requireSuperAdmin();
  const users = await prisma.admin.findMany({
    orderBy: [{ isActive: "desc" }, { role: "asc" }, { name: "asc" }],
    select: { id: true, name: true, email: true, role: true, isActive: true, lastLoginAt: true },
  });
  const activeSupers = users.filter((u) => u.role === "SUPER_ADMIN" && u.isActive).length;

  return (
    <AdminShell admin={admin} current="/admin/users">
      <PageHeader
        title="Users & Roles"
        lead={<>Who can sign in to this admin area. <strong>Editors</strong> edit all website content; <strong>super admins</strong> can also add people here and turn their sign-in on or off.</>}
        action={{ href: "#add-user-title", label: "Add User" }}
      />

      <section className="admin-panel-card admin-list-card" aria-labelledby="users-title">
        <h2 id="users-title" className="admin-list-heading">People with access <span className="admin-count">{users.length}</span></h2>
        <div className="admin-table-wrap">
          <table className="admin-table admin-list-table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Role</th>
                <th scope="col">Last sign-in</th>
                <th scope="col">Status</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const self = u.id === admin.id;
                const lastSuper = u.role === "SUPER_ADMIN" && u.isActive && activeSupers <= 1;
                return (
                  <tr key={u.id} className={u.isActive ? "" : "is-off"}>
                    <td>
                      <div className="admin-list-title">
                        <span className="admin-avatar is-small" aria-hidden="true">
                          {u.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
                        </span>
                        <span>
                          <strong>{u.name}{self && <span className="admin-badge admin-you">You</span>}</strong>
                          <small>{u.email}</small>
                        </span>
                      </div>
                    </td>
                    <td><span className={`admin-role-pill${u.role === "SUPER_ADMIN" ? " is-super" : ""}`}>{u.role === "SUPER_ADMIN" ? "Super admin" : "Editor"}</span></td>
                    <td className="admin-nowrap">{date(u.lastLoginAt)}</td>
                    <td>
                      <StatusPill tone={u.isActive ? "live" : "hidden"}>{u.isActive ? "Active" : "Turned off"}</StatusPill>
                    </td>
                    <td>
                      {self ? (
                        <small className="admin-help">Manage yourself in My account</small>
                      ) : (
                        <div className="admin-row-actions">
                          {!lastSuper && (
                            <form action={setAdminRole}>
                              <input type="hidden" name="id" value={u.id} />
                              <input type="hidden" name="role" value={u.role === "SUPER_ADMIN" ? "EDITOR" : "SUPER_ADMIN"} />
                              <button type="submit" className="admin-button is-quiet">
                                {u.role === "SUPER_ADMIN" ? "Make editor" : "Make super admin"}
                              </button>
                            </form>
                          )}
                          {!lastSuper && (
                            <form action={setAdminActive}>
                              <input type="hidden" name="id" value={u.id} />
                              <input type="hidden" name="active" value={u.isActive ? "0" : "1"} />
                              {u.isActive ? (
                                <ConfirmSubmit question={`Turn off sign-in for ${u.name}? They are signed out straight away.`} className="admin-button is-danger">
                                  Turn off
                                </ConfirmSubmit>
                              ) : (
                                <button type="submit" className="admin-button is-quiet">Turn on</button>
                              )}
                            </form>
                          )}
                          <details className="admin-inline-details">
                            <summary>Set new password</summary>
                            <SaveForm action={resetAdminPassword} submitLabel="Set password">
                              <input type="hidden" name="id" value={u.id} />
                              <PasswordField id={`reset-${u.id}`} name="password" label="New password" autoComplete="new-password" help="At least 12 characters." />
                              <PasswordField id={`reset-${u.id}-confirm`} name="confirm" label="New password again" autoComplete="new-password" />
                            </SaveForm>
                          </details>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-panel-card" aria-labelledby="add-user-title">
        <h2 id="add-user-title">Add a user</h2>
        <p className="admin-help">
          Set a first password and give it to them privately; they should change it in My account after signing in.
        </p>
        <SaveForm action={addAdmin} submitLabel="Add person">
          <div className="admin-field-row">
            <Field id="new-user-name" name="name" label="Name" kind="text" value="" required />
            <Field id="new-user-email" name="email" label="Email (used to sign in)" kind="text" value="" required />
          </div>
          <div className="admin-field">
            <label htmlFor="new-user-role">Role</label>
            <select id="new-user-role" name="role" defaultValue="EDITOR">
              <option value="EDITOR">Editor: edits website content</option>
              <option value="SUPER_ADMIN">Super admin: also manages admin users</option>
            </select>
          </div>
          <div className="admin-field-row">
            <PasswordField id="new-user-password" name="password" label="First password" autoComplete="new-password" help="At least 12 characters." />
            <PasswordField id="new-user-confirm" name="confirm" label="First password again" autoComplete="new-password" />
          </div>
        </SaveForm>
      </section>
    </AdminShell>
  );
}
