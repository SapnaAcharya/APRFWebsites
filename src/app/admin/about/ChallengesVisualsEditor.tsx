"use client";
import { useState } from "react";
import SaveForm from "../SaveForm";
import { saveAboutChallenges } from "./challenge-visual-actions";
import { ABOUT_CHALLENGE_MOTIONS, ABOUT_CHALLENGE_PALETTES, type AboutChallengeSettings } from "@/lib/content/about-challenges";

export default function ChallengesVisualsEditor({ settings }: { settings: AboutChallengeSettings }) {
  const [value, setValue] = useState(settings);
  const patchArea = (i: number, patch: Partial<AboutChallengeSettings["areas"][number]>) => setValue((v) => ({ ...v, areas: v.areas.map((area, n) => n === i ? { ...area, ...patch } : area) }));
  const moveArea = (i: number, to: number) => setValue((v) => { const areas = [...v.areas]; [areas[i], areas[to]] = [areas[to], areas[i]]; return { ...v, areas }; });
  return <section className="admin-panel-card" id="challenges-visual" aria-labelledby="challenges-visual-title">
    <div className="admin-card-head"><div><h2 id="challenges-visual-title">Challenges diagram</h2><p className="admin-card-sub admin-collection-sub">Control the research domains, labels, reach rings, palette and motion inside this designed Venn template.</p></div></div>
    <SaveForm action={saveAboutChallenges} submitLabel="Save challenges diagram" className="admin-editor-form">
      <input type="hidden" name="settings" value={JSON.stringify(value)} />
      <div className="admin-editor-grid">
        <label>Motion<select value={value.motion} onChange={(e) => setValue({ ...value, motion: e.target.value as typeof value.motion })}>{Object.entries(ABOUT_CHALLENGE_MOTIONS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
        <label>Palette<select value={value.palette} onChange={(e) => setValue({ ...value, palette: e.target.value as typeof value.palette })}>{Object.entries(ABOUT_CHALLENGE_PALETTES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
      </div>
      {value.areas.map((area, i) => <fieldset className="admin-editor-grid" key={area.id}><legend>{area.id} research domain</legend>
        <label>Diagram label<input value={area.label} maxLength={60} onChange={(e) => patchArea(i, { label: e.target.value })} /></label>
        <label className="admin-check"><input type="checkbox" checked={area.visible} onChange={(e) => patchArea(i, { visible: e.target.checked })} /> Show this domain</label>
        <div className="admin-inline-actions"><button type="button" className="admin-button is-secondary" disabled={i === 0} onClick={() => moveArea(i, i - 1)}>Move up</button><button type="button" className="admin-button is-secondary" disabled={i === value.areas.length - 1} onClick={() => moveArea(i, i + 1)}>Move down</button></div>
      </fieldset>)}
      <div className="admin-editor-grid">
        <label>Nepal ring label<input value={value.nepalLabel} maxLength={40} onChange={(e) => setValue({ ...value, nepalLabel: e.target.value })} /></label>
        <label>Beyond ring label<input value={value.beyondLabel} maxLength={40} onChange={(e) => setValue({ ...value, beyondLabel: e.target.value })} /></label>
        <label>Center label<input value={value.coreLabel} maxLength={12} onChange={(e) => setValue({ ...value, coreLabel: e.target.value })} /></label>
      </div>
      <label className="admin-check"><input type="checkbox" checked={value.showNepalRing} onChange={(e) => setValue({ ...value, showNepalRing: e.target.checked })} /> Show Nepal reach ring</label>
      <label className="admin-check"><input type="checkbox" checked={value.showBeyondRing} onChange={(e) => setValue({ ...value, showBeyondRing: e.target.checked })} /> Show beyond reach ring</label>
      <label className="admin-check"><input type="checkbox" checked={value.showCore} onChange={(e) => setValue({ ...value, showCore: e.target.checked })} /> Show APRF center</label>
    </SaveForm>
  </section>;
}
