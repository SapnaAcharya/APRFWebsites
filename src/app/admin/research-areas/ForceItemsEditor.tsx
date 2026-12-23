"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { FORCE_ICON } from "@/components/policy-research/economic/forceIcons";
import type { ForceIcon } from "@/lib/forces-graphic";

export type ForceEditorItem = {
  id: string;
  /** the title now shown, and today's default */
  title: string;
  defaultTitle: string;
  description: string;
  shown: boolean;
  icon: ForceIcon;
  defaultIcon: ForceIcon;
};

/**
 * The nodes of an "interconnected policy decisions" graphic, inside its
 * SaveForm: move earlier or later, show or hide, title, optional description
 * and an icon from the approved list. Sends order, shown.<id>, title.<id>,
 * description.<id> and icon.<id>. Nodes keep their stable id whatever their
 * position; positions and lines stay in PerspectiveStory.tsx.
 */
export default function ForceItemsEditor({
  legend,
  help,
  noun,
  items,
  initialOrder,
  maxTitle,
  maxDescription,
  descriptionHelp,
  icons,
}: {
  legend: string;
  help: string;
  /** "item" or "node", in labels */
  noun: string;
  items: ForceEditorItem[];
  initialOrder: string[];
  maxTitle: number;
  maxDescription: number;
  descriptionHelp: string;
  icons: { name: ForceIcon; label: string }[];
}) {
  const [order, setOrder] = useState<string[]>(initialOrder);
  const byId = new Map(items.map((item) => [item.id, item]));

  const move = (index: number, by: -1 | 1) =>
    setOrder((current) => {
      const next = [...current];
      [next[index], next[index + by]] = [next[index + by], next[index]];
      return next;
    });

  return (
    <fieldset className="admin-fieldset">
      <legend>{legend}</legend>
      <small className="admin-help">{help}</small>
      <input type="hidden" name="order" value={order.join(",")} />
      <ol className="admin-influence-items">
        {order.map((id, index) => {
          const item = byId.get(id)!;
          const base = `graphic-${noun}-${id}`;
          return (
            <li key={id} className="admin-influence-item">
              <div className="admin-influence-head">
                <strong>
                  {index + 1}. {item.defaultTitle}
                </strong>
                <span className="admin-influence-moves">
                  <button
                    type="button"
                    className="admin-button is-secondary"
                    onClick={() => move(index, -1)}
                    disabled={index === 0}
                    aria-label={`Move “${item.defaultTitle}” earlier`}
                  >
                    <ArrowUp size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="admin-button is-secondary"
                    onClick={() => move(index, 1)}
                    disabled={index === order.length - 1}
                    aria-label={`Move “${item.defaultTitle}” later`}
                  >
                    <ArrowDown size={15} aria-hidden="true" />
                  </button>
                </span>
              </div>
              <label className="admin-check">
                <input
                  type="checkbox"
                  name={`shown.${id}`}
                  value="1"
                  defaultChecked={item.shown}
                />
                Show this {noun}
              </label>
              <div className="admin-field">
                <label htmlFor={`${base}-title`}>Title</label>
                <input
                  id={`${base}-title`}
                  name={`title.${id}`}
                  type="text"
                  defaultValue={item.title}
                  maxLength={maxTitle}
                  aria-describedby={`${base}-title-help`}
                />
                <small id={`${base}-title-help`} className="admin-help">
                  Default: “{item.defaultTitle}”. Leave empty to use it.
                </small>
              </div>
              <div className="admin-field">
                <label htmlFor={`${base}-description`}>
                  Description (optional)
                </label>
                <input
                  id={`${base}-description`}
                  name={`description.${id}`}
                  type="text"
                  defaultValue={item.description}
                  maxLength={maxDescription}
                  aria-describedby={`${base}-description-help`}
                />
                <small id={`${base}-description-help`} className="admin-help">
                  {descriptionHelp}
                </small>
              </div>
              <fieldset className="admin-fieldset admin-icon-choice">
                <legend>Icon</legend>
                <div className="admin-icon-options">
                  {icons.map(({ name, label }) => {
                    const Icon = FORCE_ICON[name];
                    return (
                      <label
                        key={name}
                        className="admin-icon-option"
                        title={label}
                      >
                        <input
                          type="radio"
                          name={`icon.${id}`}
                          value={name}
                          defaultChecked={item.icon === name}
                        />
                        <span className="admin-icon-swatch" aria-hidden="true">
                          <Icon size={20} strokeWidth={1.7} />
                        </span>
                        <span className="admin-icon-label">
                          {label}
                          {name === item.defaultIcon ? " (default)" : ""}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </li>
          );
        })}
      </ol>
    </fieldset>
  );
}
