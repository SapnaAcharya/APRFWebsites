"use client";

import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { RotateCcw } from "lucide-react";
import {
  FOCUS_GRID,
  HERO_OVERLAYS,
  OVERLAY_PRESETS,
  clampPercent,
  type HeroFocus,
  type HeroOverlay,
} from "@/lib/hero-settings";

/**
 * The fields of one banner's settings (inside a SaveForm): a 3 × 3 grid and
 * X/Y numbers for the photo's focal point, Reset, the overlay preset, and a
 * small preview of the banner crop. Sends focusX, focusY and overlay.
 */
export default function HeroSettingsFields({
  id,
  photo,
  initial,
  defaults,
}: {
  id: string;
  /** the banner photo now shown on the page */
  photo: string;
  initial: { focus: HeroFocus; overlay: HeroOverlay };
  defaults: { focus: HeroFocus; overlay: HeroOverlay };
}) {
  const [x, setX] = useState(String(initial.focus.x));
  const [y, setY] = useState(String(initial.focus.y));
  const [overlay, setOverlay] = useState<HeroOverlay>(initial.overlay);
  const ref = useRef<HTMLDivElement>(null);

  // the preview follows what is typed, clamped the same way as on save
  const px = clampPercent(x) ?? defaults.focus.x;
  const py = clampPercent(y) ?? defaults.focus.y;
  const isDefaultFocus = px === defaults.focus.x && py === defaults.focus.y;

  const choose = (cx: number, cy: number) => {
    setX(String(cx));
    setY(String(cy));
  };

  /* Back to today's focal point and saved at once: the row is removed */
  const reset = () => {
    flushSync(() => choose(defaults.focus.x, defaults.focus.y));
    ref.current?.closest("form")?.requestSubmit();
  };

  return (
    <div ref={ref} className="admin-hero-settings">
      <div
        className="admin-hero-preview"
        style={{ "--hero-pos": `${px}% ${py}%`, "--hero-wash": String(OVERLAY_PRESETS[overlay].wash) } as CSSProperties}
        aria-hidden="true"
      >
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element -- small admin preview of the banner crop
          <img src={photo} alt="" />
        )}
        <span className="admin-hero-preview-text">Banner preview</span>
      </div>

      <fieldset className="admin-fieldset">
        <legend>Photo focal point</legend>
        <small id={`${id}-focus-help`} className="admin-help">
          The part of the photo kept in view when the banner crops it. Choose a point, or enter your own (0–100).
        </small>
        <div className="admin-focus-row">
          <div className="admin-focus-grid" role="group" aria-label="Focal point">
            {FOCUS_GRID.map((p) => (
              <button
                key={`${p.x}-${p.y}`}
                type="button"
                className="admin-focus-cell"
                aria-pressed={px === p.x && py === p.y}
                aria-label={p.label}
                title={p.label}
                onClick={() => choose(p.x, p.y)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="admin-focus-inputs">
            <div className="admin-field">
              <label htmlFor={`${id}-x`}>Across (X %)</label>
              <input
                id={`${id}-x`}
                name="focusX"
                type="number"
                inputMode="numeric"
                min={0}
                max={100}
                step={1}
                value={x}
                onChange={(e) => setX(e.target.value)}
                onBlur={() => setX(String(px))}
                aria-describedby={`${id}-focus-help`}
                required
              />
            </div>
            <div className="admin-field">
              <label htmlFor={`${id}-y`}>Down (Y %)</label>
              <input
                id={`${id}-y`}
                name="focusY"
                type="number"
                inputMode="numeric"
                min={0}
                max={100}
                step={1}
                value={y}
                onChange={(e) => setY(e.target.value)}
                onBlur={() => setY(String(py))}
                aria-describedby={`${id}-focus-help`}
                required
              />
            </div>
            <button type="button" className="admin-button is-secondary" onClick={reset} disabled={isDefaultFocus && initial.focus.x === defaults.focus.x && initial.focus.y === defaults.focus.y}>
              <RotateCcw size={15} aria-hidden="true" /> Reset
            </button>
          </div>
        </div>
        <small className="admin-help">
          Default: {defaults.focus.x}% across, {defaults.focus.y}% down. Reset goes back to it and saves.
        </small>
      </fieldset>

      <fieldset className="admin-fieldset">
        <legend>Overlay</legend>
        <small className="admin-help">How strong the green wash over the photo is. The colour stays APRF green, on phones too.</small>
        <div className="admin-overlay-options">
          {HERO_OVERLAYS.map((value) => (
            <label key={value} className="admin-overlay-option">
              <input type="radio" name="overlay" value={value} checked={overlay === value} onChange={() => setOverlay(value)} />
              <span>
                <strong>{OVERLAY_PRESETS[value].label}</strong>
                <small>{OVERLAY_PRESETS[value].help}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
