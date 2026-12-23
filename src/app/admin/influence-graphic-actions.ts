"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { influenceTextDefaults } from "@/lib/db/influence-graphic";
import {
  INFLUENCE_DOMAIN_NAMES,
  INFLUENCE_PREFIX,
  MAX_ITEM_DESCRIPTION,
  MAX_ITEM_TITLE,
  influenceIds,
  influenceKey,
  influenceTextFields,
  influenceTextKey,
  influenceTitleKey,
  isDefaultOrder,
  isInfluenceDomain,
  parseIds,
} from "@/lib/influence-graphic";
import type { SaveState } from "./content-actions";

/* The "policies influence" graphic of a Policy Research domain page
   (src/lib/influence-graphic.ts lists the keys). Each value is stored in
   SiteContent; a value at its default removes its row, so the graphic then
   looks exactly as before. intent=reset removes them all. */

/** One line: line breaks and runs of spaces become single spaces. */
const oneLine = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\s+/g, " ").trim();
/** A paragraph: one line too (the graphic's caption has no line breaks). */
const paragraph = oneLine;

type Wanted = { key: string; title: string; value: string; what: string };

export async function saveInfluenceGraphic(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const domain = formData.get("domain");
  if (!isInfluenceDomain(domain)) return { error: "Unknown research page. Reload the page." };
  const { ipAddress } = await getClientInfo();
  const ids = influenceIds(domain);
  const name = INFLUENCE_DOMAIN_NAMES[domain];
  const textKeys = influenceTextFields(domain).map(({ field }) => influenceTextKey(domain, field));
  const titleKeys = ids.map((id) => influenceTitleKey(domain, id));

  // ---- Reset: the whole graphic back to its defaults ----
  if (formData.get("intent") === "reset") {
    if (formData.get("confirm") !== "yes") return { error: "Tick the box to confirm the reset." };
    const { count } = await prisma.siteContent.deleteMany({
      where: { OR: [{ key: { in: [...textKeys, ...titleKeys] } }, { key: { startsWith: INFLUENCE_PREFIX(domain) } }] },
    });
    if (count === 0) return { ok: true, message: "The graphic already uses the defaults." };
    await logAudit({
      adminId: admin.id,
      action: "UPDATE",
      entity: "SiteContent",
      entityId: `graphic.research.${domain}.influence`,
      details: `Reset the "policies influence" graphic to defaults (${count} saved value${count === 1 ? "" : "s"} removed)`,
      ipAddress,
    });
    updateTag(CACHE_TAGS.siteContent);
    refresh();
    return { ok: true, message: "Reset. The graphic shows its original content." };
  }

  // ---- Save: check every field, then write only what changed ----
  const defaults = influenceTextDefaults(domain);
  const wanted: Wanted[] = [];
  const safe = (text: string, label: string) => (/[<>]/.test(text) ? `"${label}" cannot contain < or >.` : null);

  // section wording (the keys the page reads through getPageText)
  for (const { field, label, max, multiline } of influenceTextFields(domain)) {
    const text = multiline ? paragraph(formData.get(`text.${field}`)) : oneLine(formData.get(`text.${field}`));
    if (text.length > max) return { error: `"${label}" is too long (most ${max} characters).` };
    const unsafe = safe(text, label);
    if (unsafe) return { error: unsafe };
    wanted.push({
      key: influenceTextKey(domain, field),
      title: `${name} graphic › ${label}`,
      value: text === "" || text === defaults[field] ? "" : text,
      what: label.toLowerCase(),
    });
  }

  // order: every item once
  const order = parseIds(domain, String(formData.get("order") ?? ""));
  if (order.length !== ids.length) return { error: "The order of the items is incomplete. Reload the page." };
  wanted.push({ key: influenceKey(domain, "order"), title: `${name} graphic › Order`, value: isDefaultOrder(domain, order) ? "" : order.join(","), what: "order" });

  // shown / hidden: at least one item stays
  const hidden = ids.filter((id) => formData.get(`shown.${id}`) !== "1");
  if (hidden.length === ids.length) return { error: "Keep at least one item shown." };
  wanted.push({
    key: influenceKey(domain, "hidden"),
    title: `${name} graphic › Hidden items`,
    value: order.filter((id) => hidden.includes(id)).join(","),
    what: "shown items",
  });

  // the items
  for (const id of ids) {
    const n = order.indexOf(id) + 1;
    const title = oneLine(formData.get(`title.${id}`));
    if (title.length > MAX_ITEM_TITLE) return { error: `The title of item ${n} is too long (most ${MAX_ITEM_TITLE} characters).` };
    const description = oneLine(formData.get(`description.${id}`));
    if (description.length > MAX_ITEM_DESCRIPTION)
      return { error: `The description of item ${n} is too long (most ${MAX_ITEM_DESCRIPTION} characters).` };
    const unsafe = safe(title, `Item ${n} title`) ?? safe(description, `Item ${n} description`);
    if (unsafe) return { error: unsafe };

    let image = "";
    const imageText = String(formData.get(`image.${id}`) ?? "").trim();
    if (imageText !== "") {
      const mediaId = Number(imageText);
      if (!Number.isInteger(mediaId) || mediaId < 1) return { error: `Choose the picture of item ${n} from the list.` };
      const media = await prisma.media.findUnique({ where: { id: mediaId }, select: { mimeType: true } });
      if (!media) return { error: `The picture chosen for item ${n} no longer exists. Reload the page.` };
      if (!media.mimeType.startsWith("image/")) return { error: `The picture of item ${n} must be an image, not a document.` };
      image = String(mediaId);
    }

    const item = defaults.items[id] ?? id;
    wanted.push(
      {
        key: influenceTitleKey(domain, id),
        title: `${name} graphic › ${item} › Title`,
        value: title === "" || title === defaults.items[id] ? "" : title,
        what: `"${item}" title`,
      },
      { key: influenceKey(domain, `${id}.description`), title: `${name} graphic › ${item} › Description`, value: description, what: `"${item}" description` },
      { key: influenceKey(domain, `${id}.image`), title: `${name} graphic › ${item} › Picture`, value: image, what: `"${item}" picture` },
    );
  }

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
    entityId: `graphic.research.${domain}.influence`,
    details: `"Policies influence" graphic: changed ${changes.map((c) => c.what).join(", ")}`,
    ipAddress,
  });

  updateTag(CACHE_TAGS.siteContent);
  refresh();
  return { ok: true, message: `Saved ${changes.length} change${changes.length === 1 ? "" : "s"}. The ${name} Policy page is updated.` };
}
