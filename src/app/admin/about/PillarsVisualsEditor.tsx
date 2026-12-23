"use client";
import { useState } from "react";
import SaveForm from "../SaveForm";
import { saveAboutPillarsVisuals } from "./pillar-visual-actions";
import { ABOUT_PILLAR_ICON_IDS, ABOUT_PILLAR_MOTIONS, ABOUT_PILLAR_PALETTES, type AboutPillarsVisualSettings } from "@/lib/content/about-pillars-visuals";
import type { CollectionItem } from "@/lib/admin/content";

const ICON_NAMES = { evidence: "Evidence", innovation: "Innovation", sustainability: "Sustainability" } as const;
export default function PillarsVisualsEditor({ settings, pillars }: { settings: AboutPillarsVisualSettings; pillars: CollectionItem[] }) {
  const [value, setValue] = useState(settings);
  const icons = pillars.reduce<Record<string, (typeof ABOUT_PILLAR_ICON_IDS)[number]>>((all, pillar) => {
    all[pillar.key] = value.icons[pillar.key] ?? (ABOUT_PILLAR_ICON_IDS.includes(pillar.key as (typeof ABOUT_PILLAR_ICON_IDS)[number]) ? pillar.key as (typeof ABOUT_PILLAR_ICON_IDS)[number] : "evidence");
    return all;
  }, {});
  const updateIcon = (key: string, icon: (typeof ABOUT_PILLAR_ICON_IDS)[number]) => setValue((v) => ({ ...v, icons: { ...v.icons, [key]: icon } }));
  return <section className="admin-panel-card" id="pillars-visual" aria-labelledby="pillars-visual-title">
    <div className="admin-card-head"><div><h2 id="pillars-visual-title">Pillars illustration</h2><p className="admin-card-sub admin-collection-sub">Choose how the existing pillar list is drawn. Names, descriptions, order and visibility are managed in the Core pillars list below.</p></div></div>
    <SaveForm action={saveAboutPillarsVisuals} submitLabel="Save pillars illustration" className="admin-editor-form">
      <input type="hidden" name="settings" value={JSON.stringify({ ...value, icons })} />
      <div className="admin-editor-grid">
        <label>Motion<select value={value.motion} onChange={(e) => setValue({ ...value, motion: e.target.value as typeof value.motion })}>{Object.entries(ABOUT_PILLAR_MOTIONS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
        <label>Palette<select value={value.palette} onChange={(e) => setValue({ ...value, palette: e.target.value as typeof value.palette })}>{Object.entries(ABOUT_PILLAR_PALETTES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
        <label>Roof label<input value={value.roofLabel} maxLength={24} onChange={(e) => setValue({ ...value, roofLabel: e.target.value })} /></label>
      </div>
      <label className="admin-check"><input type="checkbox" checked={value.showRoof} onChange={(e) => setValue({ ...value, showRoof: e.target.checked })} /> Show roof and label</label>
      <label className="admin-check"><input type="checkbox" checked={value.showBase} onChange={(e) => setValue({ ...value, showBase: e.target.checked })} /> Show foundation and steps</label>
      <label className="admin-check"><input type="checkbox" checked={value.showSymbols} onChange={(e) => setValue({ ...value, showSymbols: e.target.checked })} /> Show pillar symbols</label>
      {pillars.map((pillar) => <label key={pillar.key}>{pillar.values.title || pillar.key} icon<select value={icons[pillar.key]} onChange={(e) => updateIcon(pillar.key, e.target.value as typeof ABOUT_PILLAR_ICON_IDS[number])}>{ABOUT_PILLAR_ICON_IDS.map((id) => <option key={id} value={id}>{ICON_NAMES[id]}</option>)}</select></label>)}
    </SaveForm>
  </section>;
}
