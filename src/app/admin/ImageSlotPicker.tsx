import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { MediaItem } from "@/lib/admin/media";
import { prisma } from "@/app/lib/prisma";
import { IMAGE_ANIMATIONS, IMAGE_SLOTS, animationContentKey, animationsFor, defaultAnimation, type ImageSlotId } from "@/lib/media/slots";
import SaveForm from "./SaveForm";
import SlotUpload from "./SlotUpload";
import { saveImageSlot } from "./media-actions";

/**
 * Lets the admin pick the image for one place on the site: the default photo
 * or any image from the Media library. Reusable in every editor.
 */
export default async function ImageSlotPicker({
  slot,
  chosenId,
  library,
  defaultPreview,
}: {
  slot: ImageSlotId;
  chosenId: number | null;
  library: MediaItem[];
  defaultPreview?: ReactNode;
}) {
  const images = library.filter((m) => m.mimeType.startsWith("image/"));
  // only some places can be animated; read the saved choice here so no page has to pass it down
  const offeredAnimations = animationsFor(slot);
  const savedAnimation = offeredAnimations
    ? (await prisma.siteContent.findUnique({ where: { key: animationContentKey(slot) }, select: { content: true } }))?.content
    : undefined;
  const currentAnimation = savedAnimation && (offeredAnimations as readonly string[] | null)?.includes(savedAnimation) ? savedAnimation : defaultAnimation(slot);
  const def = IMAGE_SLOTS[slot];
  const name = `slot-${slot.replaceAll(".", "-")}`;
  const chosen = chosenId !== null ? images.find((m) => m.id === chosenId) : undefined;
  const chosenExists = chosen !== undefined;
  const defaultLabel = "defaultLabel" in def ? def.defaultLabel : def.defaultSrc ? "Default photo" : "No photo";

  return (
    <details className="admin-panel admin-slot">
      <summary>
        {chosen || def.defaultSrc ? (
          <Image
            className="admin-slot-thumb"
            src={chosen ? chosen.path : def.defaultSrc ?? ""}
            alt=""
            width={chosen?.width ?? 320}
            height={chosen?.height ?? 200}
            sizes="96px"
          />
        ) : defaultPreview ? (
          <span className="admin-slot-thumb admin-slot-illustration" aria-hidden="true">{defaultPreview}</span>
        ) : (
          <span className="admin-slot-thumb admin-picker-none" aria-hidden="true">{defaultLabel}</span>
        )}
        <span className="admin-slot-text">
          <strong>{def.label}</strong>
          <small>Now showing: {chosen ? chosen.altText || chosen.originalName : defaultLabel.toLowerCase()}</small>
        </span>
        <span className="admin-slot-change" aria-hidden="true">Change</span>
      </summary>
      <div className="admin-card">
        <SaveForm action={saveImageSlot} submitLabel="Save image">
          <input type="hidden" name="slot" value={slot} />
          <fieldset className="admin-picker" aria-describedby={`${name}-help`}>
            <legend className="sr-only">{def.label}</legend>
            <small id={`${name}-help`} className="admin-help">
              {def.help}
            </small>

            <div className="admin-picker-options">
              <label className="admin-picker-option">
                <input type="radio" name="media" value="default" defaultChecked={!chosenExists} />
                {def.defaultSrc ? (
                  <Image src={def.defaultSrc} alt="" width={320} height={200} sizes="200px" />
                ) : defaultPreview ? (
                  <span className="admin-slot-default-preview" aria-hidden="true">{defaultPreview}</span>
                ) : (
                  <span className="admin-picker-none" aria-hidden="true">{defaultLabel}</span>
                )}
                <span>{defaultLabel}</span>
              </label>

              {images.map((item) => (
                <label key={item.id} className="admin-picker-option">
                  <input type="radio" name="media" value={item.id} defaultChecked={item.id === chosenId} />
                  <Image src={item.path} alt="" width={item.width ?? 320} height={item.height ?? 200} sizes="200px" />
                  <span>{item.altText || item.originalName}</span>
                </label>
              ))}
            </div>

            {images.length === 0 && (
              <p className="admin-help">
                No uploaded images yet. Use “Upload a new image” below, or <Link href="/admin/media">open Media</Link>.
              </p>
            )}
          </fieldset>

          {offeredAnimations && (
            <div className="admin-field">
              <label htmlFor={`${name}-animation`}>Animation</label>
              <select id={`${name}-animation`} name="animation" defaultValue={currentAnimation} aria-describedby={`${name}-animation-help`}>
                {offeredAnimations.map((id) => (
                  <option key={id} value={id}>
                    {IMAGE_ANIMATIONS[id].label}
                    {id === defaultAnimation(slot) ? " (current look)" : ""}
                  </option>
                ))}
              </select>
              <small id={`${name}-animation-help`} className="admin-help">
                {offeredAnimations.map((id) => `${IMAGE_ANIMATIONS[id].label}: ${IMAGE_ANIMATIONS[id].help}`).join(" ")}
                {" "}People who ask their device to reduce motion always see the still image.
              </small>
            </div>
          )}
        </SaveForm>

        <SlotUpload slot={slot} />
      </div>
    </details>
  );
}
