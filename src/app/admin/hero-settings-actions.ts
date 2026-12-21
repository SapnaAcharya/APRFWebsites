"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { heroTextDefaults } from "@/lib/db/hero-settings";
import { IMAGE_ANIMATIONS, IMAGE_SLOTS, animationContentKey, animationsFor, defaultAnimation, isImageAnimationId, slotContentKey } from "@/lib/media/slots";
import {
  DEFAULT_FOCUS,
  DEFAULT_LINKS,
  DEFAULT_OVERLAY,
  HERO_DOMAIN_NAMES,
  HERO_TEXT_FIELDS,
  OVERLAY_PRESETS,
  checkHeroLink,
  clampPercent,
  focusText,
  heroKey,
  heroTextKey,
  isHeroDomain,
  isHeroOverlay,
  sameFocus,
  type HeroDomain,
} from "@/lib/hero-settings";
import type { SaveState } from "./content-actions";

/* One Policy Research domain hero, managed in Admin → Policy Research →
   Hero management (src/lib/hero-settings.ts lists the keys). Each value is
   stored in SiteContent; a value at its default removes its row, so the
   page then looks exactly as before. intent=reset removes them all. */

/** Every SiteContent key that belongs to one domain hero. */
const heroKeys = (domain: HeroDomain) => [
  ...HERO_TEXT_FIELDS.map(({ field }) => heroTextKey(domain, field)),
  heroKey(domain, "primaryHref"),
  heroKey(domain, "secondaryHref"),
  heroKey(domain, "focus"),
  heroKey(domain, "overlay"),
  slotContentKey(`research.${domain}.hero`),
  animationContentKey(`research.${domain}.hero`),
];

/** One line of text: line breaks and runs of spaces become single spaces. */
const oneLine = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\s+/g, " ").trim();

type Wanted = { key: string; title: string; value: string; what: string };

export async function saveHeroSettings(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const domain = formData.get("domain");
  if (!isHeroDomain(domain)) return { error: "Unknown research page. Reload the page." };
  const name = HERO_DOMAIN_NAMES[domain];
  const { ipAddress } = await getClientInfo();

  // ---- Reset: every hero value of this domain back to its default ----
  if (formData.get("intent") === "reset") {
    if (formData.get("confirm") !== "yes") return { error: "Tick the box to confirm the reset." };
    const { count } = await prisma.siteContent.deleteMany({ where: { key: { in: heroKeys(domain) } } });
    if (count === 0) return { ok: true, message: `The ${name} hero already uses the defaults.` };
    await logAudit({
      adminId: admin.id,
      action: "UPDATE",
      entity: "SiteContent",
      entityId: `hero.research.${domain}`,
      details: `Reset the ${name} hero to defaults (${count} saved value${count === 1 ? "" : "s"} removed)`,
      ipAddress,
    });
    updateTag(CACHE_TAGS.siteContent);
    refresh();
    return { ok: true, message: `Reset. The ${name} hero shows its original content and look.` };
  }

  // ---- Save: check every field, then write only what changed ----
  const wanted: Wanted[] = [];

  // wording (the keys the page reads through getPageText)
  const textDefaults = heroTextDefaults(domain);
  for (const { field, label, max } of HERO_TEXT_FIELDS) {
    const text = oneLine(formData.get(field));
    if (text.length > max) return { error: `"${label}" is too long (most ${max} characters).` };
    if (/[<>]/.test(text)) return { error: `"${label}" cannot contain < or >.` };
    const value = text === "" || text === textDefaults[field] ? "" : text;
    wanted.push({ key: heroTextKey(domain, field), title: `${name} hero › ${label}`, value, what: label.toLowerCase() });
  }

  // button links
  for (const [setting, label, fallback] of [
    ["primaryHref", "Primary button link", DEFAULT_LINKS[domain].primary],
    ["secondaryHref", "Secondary button link", DEFAULT_LINKS[domain].secondary],
  ] as const) {
    const text = String(formData.get(setting) ?? "").trim();
    let value = "";
    if (text !== "" && text !== fallback) {
      const link = checkHeroLink(text);
      if (!link)
        return {
          error: `"${label}" must be a page of this site (/contact), a section of this page (#${domain}-overview), a secure web address (https://…) or mailto:…`,
        };
      value = link;
    }
    wanted.push({ key: heroKey(domain, setting), title: `${name} hero › ${label}`, value, what: label.toLowerCase() });
  }

  // banner photo: the existing image slot, "" = the default photo
  const slot = `research.${domain}.hero` as const;
  const imageText = String(formData.get("imageId") ?? "").trim();
  let imageValue = "";
  if (imageText !== "") {
    const id = Number(imageText);
    if (!Number.isInteger(id) || id < 1) return { error: "Choose the banner photo from the list." };
    const media = await prisma.media.findUnique({ where: { id }, select: { mimeType: true } });
    if (!media) return { error: "The chosen banner photo no longer exists. Reload the page." };
    if (!media.mimeType.startsWith("image/")) return { error: "The banner must be an image, not a document." };
    imageValue = String(id);
  }
  wanted.push({ key: slotContentKey(slot), title: IMAGE_SLOTS[slot].label, value: imageValue, what: "banner photo" });

  // banner animation: a preset the place offers; its default needs no row
  const animation = String(formData.get("animation") ?? defaultAnimation(slot));
  if (!isImageAnimationId(animation) || !(animationsFor(slot) ?? []).includes(animation)) return { error: "Choose one of the listed animations." };
  wanted.push({
    key: animationContentKey(slot),
    title: `${IMAGE_SLOTS[slot].label}: animation`,
    value: animation === defaultAnimation(slot) ? "" : animation,
    what: `banner animation (${IMAGE_ANIMATIONS[animation].label})`,
  });

  // appearance
  const x = clampPercent(formData.get("focusX"));
  const y = clampPercent(formData.get("focusY"));
  if (x === null || y === null) return { error: "Enter the focal point as two numbers from 0 to 100." };
  const focus = { x, y };
  const overlay = formData.get("overlay");
  if (!isHeroOverlay(overlay)) return { error: "Choose Strong, Standard or Light for the overlay." };
  wanted.push(
    {
      key: heroKey(domain, "focus"),
      title: `${name} hero › Focal point`,
      value: sameFocus(focus, DEFAULT_FOCUS[domain]) ? "" : focusText(focus),
      what: `focal point (${focusText(focus)})`,
    },
    {
      key: heroKey(domain, "overlay"),
      title: `${name} hero › Overlay`,
      value: overlay === DEFAULT_OVERLAY ? "" : overlay,
      what: `overlay (${OVERLAY_PRESETS[overlay].label})`,
    },
  );

  const stored = new Map(
    (await prisma.siteContent.findMany({ where: { key: { in: wanted.map((w) => w.key) } }, select: { key: true, content: true } })).map(
      (r) => [r.key, r.content],
    ),
  );
  const changes = wanted.filter((w) => (stored.get(w.key) ?? "") !== w.value);
  if (changes.length === 0) return { ok: true, message: "No changes to save." };

  for (const { key, title, value } of changes) {
    if (value === "") await prisma.siteContent.deleteMany({ where: { key } });
    else await prisma.siteContent.upsert({ where: { key }, create: { key, title, content: value }, update: { content: value } });
  }

  await logAudit({
    adminId: admin.id,
    action: "UPDATE",
    entity: "SiteContent",
    entityId: `hero.research.${domain}`,
    details: `${name} hero: changed ${changes.map((c) => c.what).join(", ")}`,
    ipAddress,
  });

  updateTag(CACHE_TAGS.siteContent);
  refresh();
  return { ok: true, message: `Saved ${changes.length} change${changes.length === 1 ? "" : "s"}. The ${name} page is updated.` };
}
