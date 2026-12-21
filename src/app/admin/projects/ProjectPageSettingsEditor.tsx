"use client";
import { useState } from "react";
import SaveForm from "../SaveForm";
import { saveProjectPageSettings } from "./page-settings-actions";
import { PROJECT_PAGE_SECTIONS, type ProjectPageId, type ProjectPageSettings } from "@/lib/content/project-page-settings";
const labels: Record<string, string> = { hero: "Page banner", intro: "Introduction", categories: "Project categories", projects: "Project portfolio", workflow: "How projects work" };
const pageNames: Record<ProjectPageId, string> = { landing: "Projects landing", ongoing: "Ongoing projects", completed: "Completed projects" };
export default function ProjectPageSettingsEditor({ settings }: { settings: ProjectPageSettings }) {
  const [value, setValue] = useState(settings);
  return <section className="admin-panel-card" aria-labelledby="project-layout-title"><div className="admin-card-head"><div><h2 id="project-layout-title">Project page layout and motion</h2><p className="admin-card-sub admin-collection-sub">Choose which sections appear and their order. Project details, copy, and banner images continue to use their existing editors.</p></div></div>
    <SaveForm action={saveProjectPageSettings} submitLabel="Save project layouts" className="admin-editor-form"><input type="hidden" name="settings" value={JSON.stringify(value)} />
      {(Object.keys(PROJECT_PAGE_SECTIONS) as ProjectPageId[]).map((page) => { const config = value.pages[page]; return <fieldset key={page}><legend>{pageNames[page]}</legend><label>Motion<select value={config.motion} onChange={(e) => setValue((v) => ({ ...v, pages: { ...v.pages, [page]: { ...v.pages[page], motion: e.target.value as typeof config.motion } } }))}><option value="standard">Standard</option><option value="reveal">Reveal sections</option><option value="still">Still</option></select></label>
        {config.order.map((section, index) => <div className="admin-editor-grid" key={section}><label className="admin-check"><input type="checkbox" checked={!config.hidden.includes(section)} onChange={(e) => setValue((v) => ({ ...v, pages: { ...v.pages, [page]: { ...v.pages[page], hidden: e.target.checked ? v.pages[page].hidden.filter((x) => x !== section) : [...v.pages[page].hidden, section] } } }))} />Show {labels[section]}</label><div className="admin-inline-actions"><button type="button" className="admin-button is-secondary" disabled={index === 0} onClick={() => setValue((v) => { const order = [...v.pages[page].order]; [order[index - 1], order[index]] = [order[index], order[index - 1]]; return { ...v, pages: { ...v.pages, [page]: { ...v.pages[page], order } } }; })}>Move up</button><button type="button" className="admin-button is-secondary" disabled={index === config.order.length - 1} onClick={() => setValue((v) => { const order = [...v.pages[page].order]; [order[index + 1], order[index]] = [order[index], order[index + 1]]; return { ...v, pages: { ...v.pages, [page]: { ...v.pages[page], order } } }; })}>Move down</button></div></div>)}
      </fieldset>; })}
    </SaveForm>
  </section>;
}
