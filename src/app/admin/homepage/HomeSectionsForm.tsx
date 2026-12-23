"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import SaveForm from "../SaveForm";
import { saveHomeSections } from "../home-layout-actions";
import type { HomeBlockId, HomeSectionId } from "@/lib/content/home-sections";

type Section = { id: HomeSectionId; name: string; detail: string };

/**
 * The homepage's sections after the top of the page: a switch to show or
 * hide each, and arrows to change their order. "How APRF works" sits inside
 * the About block, so it moves with it. Nothing changes until Save.
 */
export default function HomeSectionsForm({
  order,
  sections,
  hidden,
}: {
  order: HomeBlockId[];
  sections: Section[];
  hidden: HomeSectionId[];
}) {
  const [blocks, setBlocks] = useState(order);
  const [announce, setAnnounce] = useState("");
  const byId = (id: string) => sections.find((s) => s.id === id)!;

  // moves by id from the latest list, so quick repeated clicks all count
  const move = (id: HomeBlockId, step: -1 | 1) => {
    setBlocks((current) => {
      const from = current.indexOf(id);
      const to = from + step;
      if (from < 0 || to < 0 || to >= current.length) return current;
      const next = [...current];
      [next[from], next[to]] = [next[to], next[from]];
      setAnnounce(`${byId(id).name} moved to place ${to + 2} of ${next.length + 1}. Save to apply.`);
      return next;
    });
  };

  // a plain function, not a component: the tick boxes keep their state when rows move
  const renderSwitch = (id: HomeSectionId, nested = false) => {
    const s = byId(id);
    return (
      <label key={id} className={`admin-check admin-section-switch${nested ? " is-nested" : ""}`}>
        <input type="checkbox" name="show" value={id} defaultChecked={!hidden.includes(id)} />
        <span>
          <strong>{s.name}</strong>
          <small>{s.detail}</small>
        </span>
      </label>
    );
  };

  return (
    <SaveForm action={saveHomeSections} submitLabel="Save sections">
      <p className="admin-help admin-order-first">01 Top of the page: always first and always shown.</p>
      <ol className="admin-order-list" aria-label="Homepage sections, in page order">
        {blocks.map((id, index) => (
          <li key={id} className="admin-order-row">
            <input type="hidden" name="order" value={id} />
            <span className="admin-part-number" aria-hidden="true">{String(index + 2).padStart(2, "0")}</span>
            <div className="admin-order-switches">
              {renderSwitch(id)}
              {id === "about" && renderSwitch("howWeWork", true)}
            </div>
            <div className="admin-move">
              <button type="button" className="admin-icon-button" onClick={() => move(id, -1)} disabled={index === 0} aria-label={`Move ${byId(id).name} up`}>
                <ArrowUp size={16} aria-hidden="true" />
              </button>
              <button type="button" className="admin-icon-button" onClick={() => move(id, 1)} disabled={index === blocks.length - 1} aria-label={`Move ${byId(id).name} down`}>
                <ArrowDown size={16} aria-hidden="true" />
              </button>
            </div>
          </li>
        ))}
      </ol>
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
    </SaveForm>
  );
}
