"use server";

import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { forceTextDefaults } from "@/lib/db/forces-graphic";
import {
  DEFAULT_ICONS,
  FORCE_IDS,
  FORCE_TEXT_FIELDS,
  FORCES_PREFIX,
  MAX_FORCE_DESCRIPTION,
  MAX_FORCE_TITLE,
  MIN_SHOWN_FORCES,
  forceKey,
  forceTextKey,
  forceTitleKey,
  isDefaultForceOrder,
  isForceDomain,
  isForceIcon,
  parseForceIds,
} from "@/lib/forces-graphic";
import type { SaveState } from "./content-actions";

/* The "interconnected policy decisions" graphic of a Policy Research domain
   page (src/lib/forces-graphic.ts lists the keys). Each value is stored in
   SiteContent; a value at its default removes its row, so the graphic then
   looks exactly as before. intent=reset removes them all. */

/** One line: line breaks and runs of spaces become single spaces. */
const oneLine = (value: FormDataEntryValue | null) => String(value ?? "").replace(/\s+/g, " ").trim();

type Wanted = { key: string; title: string; value: string; what: string };

export async function saveForcesGraphic(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const domain = formData.get("domain");
  if (!isForceDomain(domain)) return { error: "Unknown research page. Reload the page." };
  const { ipAddress } = await getClientInfo();

  // ---- Reset: the whole graphic back to its defaults ----
  if (formData.get("intent") === "reset") {
    if (formData.get("confirm") !== "yes") return { error: "Tick the box to confirm the reset." };
    const keys = [...FORCE_TEXT_FIELDS.map(({ field }) => forceTextKey(domain, field)), ...FORCE_IDS.map((id) => forceTitleKey(domain, id))];
    const { count } = await prisma.siteContent.deleteMany({
      where: { OR: [{ key: { in: keys } }, { key: { startsWith: FORCES_PREFIX(domain) } }] },
    });
    if (count === 0) return { ok: true, message: "The graphic already uses the defaults." };
    await logAudit({
      adminId: admin.id,
      action: "UPDATE",
      entity: "SiteContent",
      entityId: `graphic.research.${domain}.forces`,
      details: `Reset the "interconnected policy decisions" graphic to defaults (${count} saved value${count === 1 ? "" : "s"} removed)`,
      ipAddress,
    });
    updateTag(CACHE_TAGS.siteContent);
    refresh();
    return { ok: true, message: "Reset. The graphic shows its original content." };
  }

  // ---- Save: check every field, then write only what changed ----
  const defaults = forceTextDefaults(domain);
  const wanted: Wanted[] = [];
  const unsafe = (text: string, label: string) => (/[<>]/.test(text) ? `"${label}" cannot contain < or >.` : null);

  // section wording (the keys the page reads through getPageText)
  for (const { field, label, max } of FORCE_TEXT_FIELDS) {
    const text = oneLine(formData.get(`text.${field}`));
    if (text.length > max) return { error: `"${label}" is too long (most ${max} characters).` };
    const problem = unsafe(text, label);
    if (problem) return { error: problem };
    wanted.push({
      key: forceTextKey(domain, field),
      title: `Economic forces graphic › ${label}`,
      value: text === "" || text === defaults[field] ? "" : text,
      what: label.toLowerCase(),
    });
  }

  // order: every node once
  const order = parseForceIds(String(formData.get("order") ?? ""));
  if (order.length !== FORCE_IDS.length) return { error: "The order of the nodes is incomplete. Reload the page." };
  wanted.push({ key: forceKey(domain, "order"), title: "Economic forces graphic › Order", value: isDefaultForceOrder(order) ? "" : order.join(","), what: "order" });

  // shown / hidden
  const hidden = FORCE_IDS.filter((id) => formData.get(`shown.${id}`) !== "1");
  if (FORCE_IDS.length - hidden.length < MIN_SHOWN_FORCES) return { error: `Keep at least ${MIN_SHOWN_FORCES} nodes shown on the ring.` };
  wanted.push({
    key: forceKey(domain, "hidden"),
    title: "Economic forces graphic › Hidden nodes",
    value: order.filter((id) => hidden.includes(id)).join(","),
    what: "shown nodes",
  });

  // the nodes
  for (const id of FORCE_IDS) {
    const n = order.indexOf(id) + 1;
    const title = oneLine(formData.get(`title.${id}`));
    if (title.length > MAX_FORCE_TITLE) return { error: `The title of node ${n} is too long (most ${MAX_FORCE_TITLE} characters).` };
    const description = oneLine(formData.get(`description.${id}`));
    if (description.length > MAX_FORCE_DESCRIPTION)
      return { error: `The description of node ${n} is too long (most ${MAX_FORCE_DESCRIPTION} characters).` };
    const problem = unsafe(title, `Node ${n} title`) ?? unsafe(description, `Node ${n} description`);
    if (problem) return { error: problem };
    const icon = String(formData.get(`icon.${id}`) ?? "");
    if (!isForceIcon(icon)) return { error: `Choose an icon for node ${n} from the list.` };

    const name = defaults.items[id];
    wanted.push(
      {
        key: forceTitleKey(domain, id),
        title: `Economic forces graphic › ${name} › Title`,
        value: title === "" || title === defaults.items[id] ? "" : title,
        what: `"${name}" title`,
      },
      { key: forceKey(domain, `${id}.description`), title: `Economic forces graphic › ${name} › Description`, value: description, what: `"${name}" description` },
      {
        key: forceKey(domain, `${id}.icon`),
        title: `Economic forces graphic › ${name} › Icon`,
        value: icon === DEFAULT_ICONS[id] ? "" : icon,
        what: `"${name}" icon`,
      },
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
    entityId: `graphic.research.${domain}.forces`,
    details: `"Interconnected policy decisions" graphic: changed ${changes.map((c) => c.what).join(", ")}`,
    ipAddress,
  });

  updateTag(CACHE_TAGS.siteContent);
  refresh();
  return { ok: true, message: `Saved ${changes.length} change${changes.length === 1 ? "" : "s"}. The Economic Policy page is updated.` };
}
