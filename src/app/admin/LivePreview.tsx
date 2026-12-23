"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Eye, Laptop, RefreshCw, Smartphone, Tablet, X } from "lucide-react";

const DEVICES = [
  { id: "desktop", label: "Desktop", width: 1280, Icon: Laptop },
  { id: "tablet", label: "Tablet", width: 820, Icon: Tablet },
  { id: "phone", label: "Phone", width: 390, Icon: Smartphone },
] as const;

/**
 * The website preview below the editor by default. The page inside is the real public page, so
 * it shows what visitors see; it reloads by itself after each save (`stamp`
 * changes) and can be shown as a desktop, tablet or phone. Closed by default.
 */
export default function LivePreview({ path, stamp, title = "Live preview", placement = "side" }: { path: string; stamp: number; title?: string; placement?: "side" | "bottom" }) {
  const [open, setOpen] = useState(false);
  const [device, setDevice] = useState<(typeof DEVICES)[number]["id"]>("desktop");
  const [box, setBox] = useState({ w: 0, h: 0 });
  const frame = useRef<HTMLIFrameElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const lastStamp = useRef(stamp);

  // reload after a save
  useEffect(() => {
    if (lastStamp.current === stamp) return;
    lastStamp.current = stamp;
    try {
      frame.current?.contentWindow?.location.reload();
    } catch {
      /* not reachable (closed): it loads fresh when opened */
    }
  }, [stamp]);

  // Side previews make room beside the editor on wide screens.
  useEffect(() => {
    if (placement !== "side") return;
    const shell = document.querySelector(".admin-shell");
    shell?.classList.toggle("has-preview", open);
    return () => shell?.classList.remove("has-preview");
  }, [open, placement]);

  // measure the stage so the page can be scaled to fit it
  useEffect(() => {
    const el = stage.current;
    if (!open || !el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [open]);

  if (!open) {
    return (
      <button type="button" className={`admin-preview-tab${placement === "bottom" ? " is-bottom" : ""}`} onClick={() => setOpen(true)} aria-expanded={false}>
        <Eye size={16} aria-hidden="true" /> Live preview
      </button>
    );
  }

  const width = DEVICES.find((d) => d.id === device)?.width ?? 1280;
  const scale = box.w ? Math.min(1, box.w / width) : 1;

  return (
    <aside className={`admin-preview${placement === "bottom" ? " is-bottom" : ""}`} aria-label={title}>
      <div className="admin-preview-bar">
        <strong>{title}</strong>
        <span className="admin-preview-devices" role="group" aria-label="Screen size">
          {DEVICES.map(({ id, label, Icon }) => (
            <button key={id} type="button" aria-pressed={device === id} onClick={() => setDevice(id)} title={label}>
              <Icon size={16} aria-hidden="true" />
              <span className="sr-only">{label}</span>
            </button>
          ))}
        </span>
        <button type="button" onClick={() => frame.current?.contentWindow?.location.reload()} title="Reload">
          <RefreshCw size={16} aria-hidden="true" />
          <span className="sr-only">Reload the preview</span>
        </button>
        <a href={path} target="_blank" rel="noopener noreferrer" title="Open in a new tab">
          <ExternalLink size={16} aria-hidden="true" />
          <span className="sr-only">Open the page in a new tab</span>
        </a>
        <button type="button" onClick={() => setOpen(false)} title="Close">
          <X size={16} aria-hidden="true" />
          <span className="sr-only">Close the preview</span>
        </button>
      </div>
      <div className="admin-preview-stage" ref={stage}>
        <iframe
          ref={frame}
          src={path}
          title={`${title}: ${path}`}
          style={{
            width,
            height: scale ? box.h / scale : box.h,
            transform: `scale(${scale})`,
            marginLeft: device === "desktop" || !box.w ? 0 : Math.max(0, (box.w - width * scale) / 2),
          }}
        />
      </div>
      <p className="admin-preview-note">Updates after each save. Shows the live website.</p>
    </aside>
  );
}
