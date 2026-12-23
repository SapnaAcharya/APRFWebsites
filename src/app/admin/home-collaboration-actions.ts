"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_HOME_COLLABORATION_SETTINGS as DEFAULT, HOME_COLLABORATION_VISUALS_KEY as KEY, HOME_COLLABORATION_ICONS, type HomeCollaborationSettings, type HomeCollaborationWay } from "@/lib/content/home-collaboration";
import type { SaveState } from "./content-actions";
const val = (d: FormData, key: string) => String(d.get(key) ?? "").trim();
const validLink = (s: string) => /^(\/(?!\/)[^\s]*|#[\w-]+|https?:\/\/[^\s]+|mailto:[^\s@]+@[^\s@]+)$/.test(s);
export async function saveHomeCollaborationSettings(_prev: SaveState, data: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const motion = val(data, "motion"), palette = val(data, "palette");
  if (!(["story", "still"].includes(motion) && ["green", "blue", "gold"].includes(palette))) return { error: "Choose an available motion and color palette." };
  const staged: { position: number; way: HomeCollaborationWay }[] = [];
  for (let i = 0; i < 6; i++) {
    if (data.get(`active_${i}`) !== "on") continue;
    const key = val(data, `key_${i}`).toLowerCase();
    const icon = val(data, `icon_${i}`), label = val(data, `label_${i}`), text = val(data, `text_${i}`), outcome = val(data, `outcome_${i}`), cta = val(data, `cta_${i}`), goesTo = val(data, `goesTo_${i}`), rawImage = val(data, `image_${i}`);
    const position = Number(val(data, `position_${i}`));
    if (!/^[a-z0-9][a-z0-9-]{0,31}$/.test(key) || !HOME_COLLABORATION_ICONS.includes(icon as HomeCollaborationWay["icon"]) || !label || label.length > 100 || !text || text.length > 1000 || !outcome || outcome.length > 100 || !cta || cta.length > 100 || !validLink(goesTo) || !Number.isInteger(position) || position < 0 || position > 5) return { error: `Complete all fields and choose valid icon, order and button destination for option ${i + 1}.` };
    let mediaId: number | null = null;
    if (rawImage && rawImage !== "icon") {
      mediaId = Number(rawImage);
      if (!Number.isInteger(mediaId) || mediaId < 1 || !await prisma.media.findFirst({ where: { id: mediaId, mimeType: { startsWith: "image/" } }, select: { id: true } })) return { error: `Choose an available image for ${label}.` };
    }
    staged.push({ position, way: { key, icon: icon as HomeCollaborationWay["icon"], mediaId, image: null, label, text, outcome, cta, goesTo } });
  }
  if (!staged.length || staged.length > 6) return { error: "Add between one and six collaboration options." };
  if (new Set(staged.map(({ way }) => way.key)).size !== staged.length || new Set(staged.map(({ position }) => position)).size !== staged.length) return { error: "Each option needs a unique key and position." };
  const labelKeys = staged.map(({ way }) => way.label.toLocaleLowerCase().replace(/\s+/g, " ").trim());
  if (new Set(labelKeys).size !== labelKeys.length) return { error: "Give each collaboration option a different label." };
  const selectedImages = staged.map(({ way }) => way.mediaId).filter((id): id is number => id !== null);
  if (new Set(selectedImages).size !== selectedImages.length) return { error: "Use each artwork image only once across the collaboration options." };
  const settings: HomeCollaborationSettings = { configured: true, ways: staged.sort((a, b) => a.position - b.position).map(({ way }) => way), motion: motion as HomeCollaborationSettings["motion"], palette: palette as HomeCollaborationSettings["palette"], autoCycle: data.get("autoCycle") === "on", showRidges: data.get("showRidges") === "on", showConnector: data.get("showConnector") === "on", showTraveller: data.get("showTraveller") === "on", showRipple: data.get("showRipple") === "on", showOutcome: data.get("showOutcome") === "on" };
  const content = JSON.stringify(settings), old = await prisma.siteContent.findUnique({ where: { key: KEY }, select: { content: true } });
  if (old?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: KEY }, create: { key: KEY, title: "Homepage collaboration settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo(); await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: KEY, details: "Updated homepage collaboration options and visuals", ipAddress });
  updateTag(CACHE_TAGS.siteContent); updateTag(CACHE_TAGS.media); refresh(); return { ok: true, message: "Saved. The Collaboration section is updated." };
}
export async function resetHomeCollaborationSettings() {
  const admin = await requireAdmin(); const { count } = await prisma.siteContent.deleteMany({ where: { key: KEY } }); if (!count) return;
  const { ipAddress } = await getClientInfo(); await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: KEY, details: "Restored default homepage collaboration settings", ipAddress });
  updateTag(CACHE_TAGS.siteContent); updateTag(CACHE_TAGS.media); refresh();
}
