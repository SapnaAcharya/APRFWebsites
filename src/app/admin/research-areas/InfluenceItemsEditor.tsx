"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import ImagePicker from "../ImagePicker";
import { MAX_ITEM_DESCRIPTION, MAX_ITEM_TITLE, type InfluenceId } from "@/lib/influence-graphic";

type PickerImage = { id: number; path: string; originalName: string; altText: string | null };

export type EditorItem = {
  id: InfluenceId;
  /** the title now shown, and today's default */
  title: string;
  defaultTitle: string;
  description: string;
  imageId: number | null;
  shown: boolean;
};

/**
 * The items of a "policies influence" graphic, inside its SaveForm: move up
 * or down, show or hide, title, optional description and a picture in place
 * of the drawing. Sends order, shown.<id>, title.<id>, description.<id> and
 * image.<id>. Items keep their stable id whatever their position.
 */
export default function InfluenceItemsEditor({
  items,
  initialOrder,
  images,
}: {
  items: EditorItem[];
  initialOrder: InfluenceId[];
  images: PickerImage[];
}) {
  const [order, setOrder] = useState<InfluenceId[]>(initialOrder);
  const byId = new Map(items.map((item) => [item.id, item]));

  const move = (index: number, by: -1 | 1) =>
    setOrder((current) => {
      const next = [...current];
      [next[index], next[index + by]] = [next[index + by], next[index]];
      return next;
    });

  return (
    <fieldset className="admin-fieldset">
      <legend>2. Graphic items</legend>
      <small className="admin-help">
        The items above the dotted lines, left to right. Move them, hide one (at least one stays), or give one a picture instead of its
        drawing. The drawings and their motion stay as designed.
      </small>
      <input type="hidden" name="order" value={order.join(",")} />
      <ol className="admin-influence-items">
        {order.map((id, index) => {
          const item = byId.get(id)!;
          const base = `influence-${id}`;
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
                    aria-label={`Move “${item.defaultTitle}” earlier (further left on the page)`}
                  >
                    <ArrowUp size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="admin-button is-secondary"
                    onClick={() => move(index, 1)}
                    disabled={index === order.length - 1}
                    aria-label={`Move “${item.defaultTitle}” later (further right on the page)`}
                  >
                    <ArrowDown size={15} aria-hidden="true" />
                  </button>
                </span>
              </div>
              <label className="admin-check">
                <input type="checkbox" name={`shown.${id}`} value="1" defaultChecked={item.shown} />
                Show this item
              </label>
              <div className="admin-field">
                <label htmlFor={`${base}-title`}>Title</label>
                <input
                  id={`${base}-title`}
                  name={`title.${id}`}
                  type="text"
                  defaultValue={item.title}
                  maxLength={MAX_ITEM_TITLE}
                  aria-describedby={`${base}-title-help`}
                />
                <small id={`${base}-title-help`} className="admin-help">
                  Default: “{item.defaultTitle}”. Leave empty to use it.
                </small>
              </div>
              <div className="admin-field">
                <label htmlFor={`${base}-description`}>Description (optional)</label>
                <input
                  id={`${base}-description`}
                  name={`description.${id}`}
                  type="text"
                  defaultValue={item.description}
                  maxLength={MAX_ITEM_DESCRIPTION}
                  aria-describedby={`${base}-description-help`}
                />
                <small id={`${base}-description-help`} className="admin-help">
                  A short line under the title. Empty by default, which keeps the graphic as it is.
                </small>
              </div>
              <ImagePicker
                id={`${base}-image`}
                name={`image.${id}`}
                legend="Picture"
                help="Keep the drawing, or choose a picture for this tile (shown at 160 × 110, cropped to fit)."
                noneTile="Drawing"
                noneLabel="Default drawing"
                images={images}
                chosen={item.imageId}
              />
            </li>
          );
        })}
      </ol>
    </fieldset>
  );
}
