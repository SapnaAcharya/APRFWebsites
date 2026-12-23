import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth/session";
import { getAdminMenus, type AdminMenuLink } from "@/lib/admin/menus";
import { DEFAULT_MENUS, MENU_IDS, MENU_NAMES, type MenuId } from "@/content/navigation";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import SettingsTabs from "../SettingsTabs";
import Field from "../Field";
import SaveForm from "../SaveForm";
import ConfirmSubmit from "../ConfirmSubmit";
import {
  addMenuLink,
  deleteMenuLink,
  moveMenuLink,
  resetMenu,
  saveMenuLink,
  setMenuLinkVisible,
  startMenu,
} from "../menu-actions";

export const metadata = { title: "Menus" };

export default function MenusPage() {
  return <Suspense fallback={<p className="admin-loading">Loading…</p>}><Menus /></Suspense>;
}

async function Menus() {
  const admin = await requireAdmin();
  const menus = await getAdminMenus();
  return (
    <AdminShell admin={admin} current="/admin/site" preview={{ path: "/", title: "Website preview" }}>
      <PageHeader
        title="Settings: Menus"
        lead={<>The links in the site header and in the footer&apos;s two link columns: their text, where they go, their order, and whether they are shown. A link goes to a page of this site (starting with /, for example /about or /about#team) or to a full web address. The footer&apos;s column headings are in General → Header and footer text.</>}
      />
      <SettingsTabs current="/admin/menus" />
      {MENU_IDS.map((menu) => (
        <MenuSection key={menu} menu={menu} saved={menus[menu].saved} links={menus[menu].links} />
      ))}
    </AdminShell>
  );
}

function MenuSection({ menu, saved, links }: { menu: MenuId; saved: boolean; links: AdminMenuLink[] }) {
  const titleId = `menu-${menu}-title`;
  return (
    <section className="admin-panel-card admin-menu-card" id={`menu-${menu.toLowerCase()}`} aria-labelledby={titleId}>
      <div className="admin-card-head">
        <div>
          <h2 id={titleId}>{MENU_NAMES[menu]}</h2>
          <p className="admin-card-sub admin-collection-sub">
            {saved ? `${links.length} link${links.length === 1 ? "" : "s"}, stored in the database.` : "Not yet stored in the database: showing the original links."}
          </p>
        </div>
      </div>
      {!saved ? (
        <>
                    <ul className="admin-help">
            {DEFAULT_MENUS[menu].map((link) => (
              <li key={link.href}>
                {link.label} <code>{link.href}</code>
                {link.children && ` (${link.children.length} sub-links)`}
              </li>
            ))}
          </ul>
          <form action={startMenu}>
            <input type="hidden" name="menu" value={menu} />
            <button type="submit" className="admin-button">Store and edit this menu</button>
          </form>
        </>
      ) : (
        <>
          <ol className="admin-items">
            {links.map((link, index) => (
              <LinkCard key={link.id} menu={menu} link={link} first={index === 0} last={index === links.length - 1} canDelete={links.length > 1} topLevel />
            ))}
          </ol>
          <SaveForm action={addMenuLink} submitLabel="Add link">
            <input type="hidden" name="menu" value={menu} />
            <Field id={`new-${menu}-label`} name="label" label="New link: text" kind="text" value="" required />
            <Field id={`new-${menu}-href`} name="href" label="New link: goes to" kind="text" value="" required help="For example /publications or https://…" />
          </SaveForm>
          <form action={resetMenu} className="admin-form-actions">
            <input type="hidden" name="menu" value={menu} />
            <ConfirmSubmit question="Replace this menu with its original links? Your changes to it will be lost." className="admin-button is-quiet">
              Restore the original links
            </ConfirmSubmit>
          </form>
        </>
      )}
    </section>
  );
}

function LinkCard({
  menu,
  link,
  first,
  last,
  canDelete,
  topLevel,
}: {
  menu: MenuId;
  link: AdminMenuLink;
  first: boolean;
  last: boolean;
  canDelete: boolean;
  topLevel: boolean;
}) {
  return (
    <li className={`admin-card admin-item${link.isVisible ? "" : " is-hidden"}`}>
      <div className="admin-item-head">
        <h3>
          {link.label}
          {!link.isVisible && <span className="admin-badge">Hidden</span>}
        </h3>
        <div className="admin-move">
          <form action={moveMenuLink}>
            <input type="hidden" name="id" value={link.id} />
            <input type="hidden" name="direction" value="up" />
            <button type="submit" className="admin-icon-button" disabled={first} aria-label={`Move ${link.label} up`}>↑</button>
          </form>
          <form action={moveMenuLink}>
            <input type="hidden" name="id" value={link.id} />
            <input type="hidden" name="direction" value="down" />
            <button type="submit" className="admin-icon-button" disabled={last} aria-label={`Move ${link.label} down`}>↓</button>
          </form>
        </div>
      </div>
      <SaveForm action={saveMenuLink} submitLabel="Save link">
        <input type="hidden" name="id" value={link.id} />
        <Field id={`link-${link.id}-label`} name="label" label="Text" kind="text" value={link.label} required />
        <Field id={`link-${link.id}-href`} name="href" label="Goes to" kind="text" value={link.href} required />
      </SaveForm>
      <div className="admin-form-actions">
        <form action={setMenuLinkVisible}>
          <input type="hidden" name="id" value={link.id} />
          <input type="hidden" name="show" value={link.isVisible ? "0" : "1"} />
          <button type="submit" className="admin-button is-quiet">{link.isVisible ? "Hide" : "Show"}</button>
        </form>
        {canDelete && (
          <form action={deleteMenuLink}>
            <input type="hidden" name="id" value={link.id} />
            <ConfirmSubmit
              question={`Delete “${link.label}”${link.children.length ? " and its sub-links" : ""}?`}
              className="admin-button is-danger"
            >
              Delete
            </ConfirmSubmit>
          </form>
        )}
      </div>

      {topLevel && menu === "HEADER" && (
        <details className="admin-sublinks">
          <summary>Sub-links ({link.children.length})</summary>
          {link.children.length > 0 && (
            <ol className="admin-items">
              {link.children.map((child, i) => (
                <LinkCard
                  key={child.id}
                  menu={menu}
                  link={child}
                  first={i === 0}
                  last={i === link.children.length - 1}
                  canDelete
                  topLevel={false}
                />
              ))}
            </ol>
          )}
          <SaveForm action={addMenuLink} submitLabel="Add sub-link">
            <input type="hidden" name="menu" value={menu} />
            <input type="hidden" name="parentId" value={link.id} />
            <Field id={`new-sub-${link.id}-label`} name="label" label="New sub-link: text" kind="text" value="" required />
            <Field id={`new-sub-${link.id}-href`} name="href" label="New sub-link: goes to" kind="text" value="" required />
          </SaveForm>
        </details>
      )}
    </li>
  );
}
