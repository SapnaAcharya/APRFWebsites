import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { getAdminPeople } from "@/lib/admin/people";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import { RowActions, StatusPill } from "../ListParts";
import { deletePerson } from "../people-actions";

export const metadata = { title: "About Us: Board & Team" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
type Tab = "all" | "expert" | "board";

const TABS: { value: Tab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "expert", label: "Team of Experts" },
  { value: "board", label: "Advisory Board" },
];

export default function AdminPeoplePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <People searchParams={searchParams} />
    </Suspense>
  );
}

async function People({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const tab: Tab = params.group === "expert" || params.group === "board" ? params.group : "all";
  const people = await getAdminPeople();
  const isExpert = (p: (typeof people)[number]) => p.category === "EXPERT";
  const counts: Record<Tab, number> = {
    all: people.length,
    expert: people.filter(isExpert).length,
    board: people.filter((p) => !isExpert(p)).length,
  };
  const shown = people.filter((p) => tab === "all" || (tab === "expert") === isExpert(p));

  return (
    <AdminShell admin={admin} current="/admin/people" preview={{ path: "/about/team", title: "Team page preview" }}>
      <PageHeader
        title="About Us: Board & Team"
        lead="Manage Advisory Board and Team of Experts profiles. Visible profiles appear on the About pages."
        action={{ href: "/admin/people/new", label: "Add Profile" }}
      />

      <div className="admin-panel-card admin-list-card">
        <div className="admin-list-toolbar">
          <nav className="admin-filters" aria-label="Filter profiles">
            {TABS.map((t) => (
              <Link
                key={t.value}
                href={t.value === "all" ? "/admin/people" : `/admin/people?group=${t.value}`}
                className="admin-filter"
                aria-current={t.value === tab ? "page" : undefined}
              >
                {t.label} <span className="admin-count">{counts[t.value]}</span>
              </Link>
            ))}
          </nav>
        </div>

        {shown.length === 0 ? (
          <p className="admin-empty admin-list-empty">
            {people.length === 0 ? "No profiles have been added. Add a profile once APRF has approved it." : "No profiles in this group yet."}
          </p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table admin-list-table">
              <caption className="sr-only">Team and board profiles</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Group</th>
                  <th scope="col">Status</th>
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {shown.map((person) => (
                  <tr key={person.id}>
                    <td>
                      <div className="admin-list-title">
                        <span className="admin-person-photo">
                          {person.image ? (
                            // eslint-disable-next-line @next/next/no-img-element -- small admin preview
                            <img src={person.image} alt="" loading="lazy" />
                          ) : (
                            <span aria-hidden="true">{person.name.trim().charAt(0).toUpperCase()}</span>
                          )}
                        </span>
                        <span>
                          <Link href={`/admin/people/${person.id}`}>{person.name}</Link>
                          <small>{person.designation}</small>
                        </span>
                      </div>
                    </td>
                    <td>{isExpert(person) ? "Team of Experts" : "Advisory Board"}</td>
                    <td><StatusPill tone={person.isActive ? "live" : "hidden"}>{person.isActive ? "Visible" : "Hidden"}</StatusPill></td>
                    <td>
                      <RowActions
                        name={person.name}
                        view={person.isActive ? (isExpert(person) ? "/about/team" : "/about/advisory-board") : null}
                        edit={`/admin/people/${person.id}`}
                        remove={{ action: deletePerson, id: person.id, question: `Delete ${person.name}'s profile? This cannot be undone.` }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
