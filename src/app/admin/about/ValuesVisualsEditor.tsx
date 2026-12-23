"use client";
import { useState } from "react";
import SaveForm from "../SaveForm";
import { saveAboutValuesVisuals } from "./values-visual-actions";
import { ABOUT_VALUE_MOTIONS, ABOUT_VALUE_PALETTES, VALUE_SCENE_IDS, type AboutValuesVisualSettings, type ValueSceneId } from "@/lib/content/about-values-visuals";
import type { CollectionItem } from "@/lib/admin/content";
import type { MediaItem } from "@/lib/admin/media";
const names = { integrity: "Integrity", excellence: "Excellence", collaboration: "Collaboration", "non-partisanship": "Non-partisanship", "global-perspective": "Global perspective" } as const;
export default function ValuesVisualsEditor({ settings, values, library }: { settings: AboutValuesVisualSettings; values: CollectionItem[]; library: MediaItem[] }) {
  const [v, setV] = useState(settings);
  const artwork = values.reduce<AboutValuesVisualSettings["artwork"]>((out, item) => { out[item.key] = v.artwork[item.key] ?? { scene: VALUE_SCENE_IDS.includes(item.key as ValueSceneId) ? item.key as ValueSceneId : "integrity", mediaId: null, image: null }; return out; }, {});
  const patch = (key: string, value: Partial<AboutValuesVisualSettings["artwork"][string]>) => setV((s) => ({ ...s, artwork: { ...s.artwork, [key]: { ...(s.artwork[key] ?? { scene: "integrity", mediaId: null, image: null }), ...value } } }));
  return <section className="admin-panel-card" id="values-visuals" aria-labelledby="values-visuals-title"><div className="admin-card-head"><div><h2 id="values-visuals-title">Values compass illustration</h2><p className="admin-card-sub admin-collection-sub">The values list controls the compass points. Set the artwork, motion and visible compass shapes here.</p></div></div>
    <SaveForm action={saveAboutValuesVisuals} submitLabel="Save compass illustration" className="admin-editor-form">
      <input type="hidden" name="settings" value={JSON.stringify({ ...v, artwork })} />
      <div className="admin-editor-grid"><label>Motion<select value={v.motion} onChange={(e) => setV({ ...v, motion: e.target.value as typeof v.motion })}>{Object.entries(ABOUT_VALUE_MOTIONS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label><label>Palette<select value={v.palette} onChange={(e) => setV({ ...v, palette: e.target.value as typeof v.palette })}>{Object.entries(ABOUT_VALUE_PALETTES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label><label>Center label<input value={v.centerLabel} maxLength={20} onChange={(e) => setV({ ...v, centerLabel: e.target.value })} /></label></div>
      {(["showDial", "showTicks", "showNeedle", "showCenter"] as const).map((key) => <label className="admin-check" key={key}><input type="checkbox" checked={v[key]} onChange={(e) => setV({ ...v, [key]: e.target.checked })} />{({ showDial: "Show compass dial", showTicks: "Show degree ticks", showNeedle: "Show compass needle", showCenter: "Show center label" })[key]}</label>)}
      {values.map((item) => <fieldset className="admin-editor-grid" key={item.key}><legend>{item.values.title || item.key}</legend><label>Approved symbol<select value={artwork[item.key].scene} onChange={(e) => patch(item.key, { scene: e.target.value as ValueSceneId })}>{VALUE_SCENE_IDS.map((id) => <option key={id} value={id}>{names[id]}</option>)}</select></label><label>Optional image<select value={artwork[item.key].mediaId ?? ""} onChange={(e) => patch(item.key, { mediaId: e.target.value ? Number(e.target.value) : null })}><option value="">Use approved symbol</option>{library.map((m) => <option key={m.id} value={m.id}>{m.altText || m.originalName}</option>)}</select></label></fieldset>)}
    </SaveForm>
  </section>;
}
