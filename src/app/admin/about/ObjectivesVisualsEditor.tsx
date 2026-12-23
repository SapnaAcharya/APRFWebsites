"use client";
import { useState } from "react";
import SaveForm from "../SaveForm";
import { saveAboutObjectivesVisuals } from "./objectives-visual-actions";
import { ABOUT_OBJECTIVE_MOTIONS, ABOUT_OBJECTIVE_PALETTES, OBJECTIVE_SCENE_IDS, DEFAULT_OBJECTIVE_LINKS, type AboutObjectivesVisualSettings, type ObjectiveSceneId } from "@/lib/content/about-objectives-visuals";
import type { CollectionItem } from "@/lib/admin/content";
import type { MediaItem } from "@/lib/admin/media";

const sceneLabels: Record<ObjectiveSceneId, string> = { "policy-research": "Policy research", "market-research": "Market research", "consulting-services": "Consulting", "capacity-development": "Capacity development", "policy-discourse": "Policy discourse", "research-publications": "Research publications", "collaboration-partnerships": "Collaboration" };
export default function ObjectivesVisualsEditor({ settings, objectives, library }: { settings: AboutObjectivesVisualSettings; objectives: CollectionItem[]; library: MediaItem[] }) {
  const [value, setValue] = useState(settings);
  const artwork = objectives.reduce<AboutObjectivesVisualSettings["artwork"]>((all, objective) => {
    all[objective.key] = value.artwork[objective.key] ?? { scene: OBJECTIVE_SCENE_IDS.includes(objective.key as ObjectiveSceneId) ? objective.key as ObjectiveSceneId : "policy-research", mediaId: null, image: null, href: DEFAULT_OBJECTIVE_LINKS[objective.key] ?? "/about/objectives" };
    return all;
  }, {});
  const updateArt = (key: string, patch: Partial<AboutObjectivesVisualSettings["artwork"][string]>) => setValue((v) => ({ ...v, artwork: { ...v.artwork, [key]: { ...(v.artwork[key] ?? { scene: "policy-research", mediaId: null, image: null, href: DEFAULT_OBJECTIVE_LINKS[key] ?? "/about/objectives" }), ...patch } } }));
  return <section className="admin-panel-card" id="objectives-visual" aria-labelledby="objectives-visual-title">
    <div className="admin-card-head"><div><h2 id="objectives-visual-title">Objectives flow illustration</h2><p className="admin-card-sub admin-collection-sub">The objectives list below controls names, descriptions, order and visibility. Set each node’s approved scene or choose an image here.</p></div></div>
    <SaveForm action={saveAboutObjectivesVisuals} submitLabel="Save objectives illustration" className="admin-editor-form">
      <input type="hidden" name="settings" value={JSON.stringify({ ...value, artwork })} />
      <div className="admin-editor-grid">
        <label>Motion<select value={value.motion} onChange={(e) => setValue({ ...value, motion: e.target.value as typeof value.motion })}>{Object.entries(ABOUT_OBJECTIVE_MOTIONS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
        <label>Palette<select value={value.palette} onChange={(e) => setValue({ ...value, palette: e.target.value as typeof value.palette })}>{Object.entries(ABOUT_OBJECTIVE_PALETTES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label>
      </div>
      <label className="admin-check"><input type="checkbox" checked={value.showOrbit} onChange={(e) => setValue({ ...value, showOrbit: e.target.checked })} /> Show orbit path</label>
      <label className="admin-check"><input type="checkbox" checked={value.showSpokes} onChange={(e) => setValue({ ...value, showSpokes: e.target.checked })} /> Show connections to objectives</label>
      <label className="admin-check"><input type="checkbox" checked={value.showHub} onChange={(e) => setValue({ ...value, showHub: e.target.checked })} /> Show center hub</label>
      {objectives.map((objective) => {
        const art = artwork[objective.key];
        return <fieldset className="admin-editor-grid" key={objective.key}><legend>{objective.values.title || objective.key}</legend>
          <label>Built-in scene<select value={art.scene} onChange={(e) => updateArt(objective.key, { scene: e.target.value as ObjectiveSceneId })}>{OBJECTIVE_SCENE_IDS.map((id) => <option key={id} value={id}>{sceneLabels[id]}</option>)}</select></label>
          <label>Optional Media Library image<select value={art.mediaId ?? ""} onChange={(e) => updateArt(objective.key, { mediaId: e.target.value ? Number(e.target.value) : null })}><option value="">Use selected built-in scene</option>{library.map((media) => <option key={media.id} value={media.id}>{media.altText || media.originalName}</option>)}</select></label>
          <label>Link destination<input value={art.href} maxLength={200} onChange={(e) => updateArt(objective.key, { href: e.target.value })} /><small className="admin-help">Use an internal page path such as /contact.</small></label>
        </fieldset>;
      })}
    </SaveForm>
  </section>;
}
