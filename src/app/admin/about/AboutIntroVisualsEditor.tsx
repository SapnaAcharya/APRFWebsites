"use client";
import { useState } from "react";
import SaveForm from "../SaveForm";
import { saveAboutIntroVisuals } from "./intro-visual-actions";
import { ABOUT_INTRO_ICONS, ABOUT_INTRO_MOTION_LABELS, ABOUT_INTRO_PALETTE_LABELS, type AboutIntroVisualSettings } from "@/lib/content/about-intro-visuals";
import type { MediaItem } from "@/lib/admin/media";

const ICON_LABELS: Record<string, string> = { evidence: "Evidence", innovation: "Innovation", sustainability: "Sustainability", research: "Research", consulting: "Consulting", dialogue: "Dialogue", decisionMaker: "Decision maker", community: "Community", institution: "Institution" };
export default function AboutIntroVisualsEditor({ settings, library }: { settings: AboutIntroVisualSettings; library: MediaItem[] }) {
  const [value, setValue] = useState(settings);
  const updateZone = (i: number, patch: Partial<AboutIntroVisualSettings["zones"][number]>) => setValue((v) => ({ ...v, zones: v.zones.map((z, n) => n === i ? { ...z, ...patch } : z) }));
  const updateItem = (zi: number, ii: number, patch: Partial<AboutIntroVisualSettings["zones"][number]["items"][number]>) => setValue((v) => ({ ...v, zones: v.zones.map((z, n) => n === zi ? { ...z, items: z.items.map((item, j) => j === ii ? { ...item, ...patch } : item) } : z) }));
  return <section className="admin-panel-card" id="intro-visuals" aria-labelledby="intro-visuals-title">
    <div className="admin-card-head"><div><h2 id="intro-visuals-title">Introduction illustration</h2><p className="admin-card-sub admin-collection-sub">Edit the content inside this designed template. The layout stays coherent while admins control its labels, order, images, colors and approved motion.</p></div></div>
    <SaveForm action={saveAboutIntroVisuals} submitLabel="Save illustration" className="admin-editor-form">
      <input type="hidden" name="settings" value={JSON.stringify(value)} />
      <div className="admin-editor-grid">
        <label>Motion<select value={value.motion} onChange={(e) => setValue({ ...value, motion: e.target.value as typeof value.motion })}>{Object.entries(ABOUT_INTRO_MOTION_LABELS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}</select></label>
        <label>Palette<select value={value.palette} onChange={(e) => setValue({ ...value, palette: e.target.value as typeof value.palette })}>{Object.entries(ABOUT_INTRO_PALETTE_LABELS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}</select></label>
      </div>
      <label className="admin-check"><input type="checkbox" checked={value.showBridge} onChange={(e) => setValue({ ...value, showBridge: e.target.checked })} /> Show bridge illustration</label>
      <label className="admin-check"><input type="checkbox" checked={value.showNepalMap} onChange={(e) => setValue({ ...value, showNepalMap: e.target.checked })} /> Show Nepal map</label>
      <label>Nepal map caption<input value={value.mapCaption} maxLength={140} onChange={(e) => setValue({ ...value, mapCaption: e.target.value })} /></label>
      {value.zones.map((zone, zi) => <fieldset className="admin-panel-card" key={zone.id}><legend>Zone {zi + 1}</legend>
        <label>Zone title<input value={zone.label} maxLength={100} onChange={(e) => updateZone(zi, { label: e.target.value })} /></label>
        {zone.items.map((item, ii) => <div className="admin-editor-grid" key={`${zone.id}-${ii}`}>
          <label>Item {ii + 1}<input value={item.text} maxLength={120} onChange={(e) => updateItem(zi, ii, { text: e.target.value })} /></label>
          <label>Approved icon<select value={item.icon} onChange={(e) => updateItem(zi, ii, { icon: e.target.value as typeof item.icon })}>{ABOUT_INTRO_ICONS.map((icon) => <option key={icon} value={icon}>{ICON_LABELS[icon]}</option>)}</select></label>
          <label>Optional image<select value={item.mediaId ?? ""} onChange={(e) => updateItem(zi, ii, { mediaId: e.target.value ? Number(e.target.value) : null })}><option value="">Use built-in icon</option>{library.map((media) => <option key={media.id} value={media.id}>{media.altText || media.originalName}</option>)}</select></label>
          <div className="admin-inline-actions"><button type="button" className="admin-button is-secondary" disabled={ii === 0} onClick={() => updateZone(zi, { items: zone.items.map((entry, n, all) => n === ii - 1 ? all[ii] : n === ii ? all[ii - 1] : entry) })}>Move up</button><button type="button" className="admin-button is-secondary" disabled={ii === zone.items.length - 1} onClick={() => updateZone(zi, { items: zone.items.map((entry, n, all) => n === ii + 1 ? all[ii] : n === ii ? all[ii + 1] : entry) })}>Move down</button><button type="button" className="admin-button is-secondary" disabled={zone.items.length <= 1} onClick={() => updateZone(zi, { items: zone.items.filter((_, n) => n !== ii) })}>Remove item</button></div>
        </div>)}
        <div className="admin-inline-actions"><button type="button" className="admin-button is-secondary" disabled={zone.items.length >= 6} onClick={() => updateZone(zi, { items: [...zone.items, { text: "New item", icon: "evidence", mediaId: null, image: null }] })}>Add item</button><button type="button" className="admin-button is-secondary" disabled={zi === 0} onClick={() => setValue((v) => { const zones = [...v.zones]; [zones[zi-1], zones[zi]] = [zones[zi], zones[zi-1]]; return { ...v, zones }; })}>Move up</button><button type="button" className="admin-button is-secondary" disabled={zi === value.zones.length - 1} onClick={() => setValue((v) => { const zones = [...v.zones]; [zones[zi+1], zones[zi]] = [zones[zi], zones[zi+1]]; return { ...v, zones }; })}>Move down</button><button type="button" className="admin-button is-secondary" disabled={value.zones.length <= 1} onClick={() => setValue((v) => ({ ...v, zones: v.zones.filter((_, n) => n !== zi) }))}>Remove zone</button></div>
      </fieldset>)}
      <button type="button" className="admin-button is-secondary" disabled={value.zones.length >= 6} onClick={() => setValue((v) => ({ ...v, zones: [...v.zones, { id: `zone-${Date.now()}`, label: "New zone", items: [{ text: "New item", icon: "evidence", mediaId: null, image: null }] }] }))}>Add zone</button>
    </SaveForm>
  </section>;
}
