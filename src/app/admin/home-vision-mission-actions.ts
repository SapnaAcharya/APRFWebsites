"use server";
import { refresh, updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import { DEFAULT_HOME_VISION_MISSION_VISUALS as DEFAULT, HOME_VISION_MISSION_VISUALS_KEY as KEY, HOME_VM_ICONS, HOME_VM_MOTIONS, HOME_VM_PALETTES, type HomeVisionMissionVisuals, type HomeVmArtwork } from "@/lib/content/home-vision-mission";
import type { SaveState } from "./content-actions";
const value = (d: FormData, k: string) => String(d.get(k) ?? "").trim();
export async function saveHomeVisionMissionVisuals(_prev: SaveState, data: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const motion = value(data, "motion"), palette = value(data, "palette");
  if (!HOME_VM_MOTIONS.includes(motion as HomeVisionMissionVisuals["motion"]) || !HOME_VM_PALETTES.includes(palette as HomeVisionMissionVisuals["palette"])) return { error: "Choose an available motion and palette." };
  const parseArt = async (kind: "mission" | "vision"): Promise<HomeVmArtwork[] | null> => {
    const fallback = kind === "mission" ? DEFAULT.missionArtwork : DEFAULT.visionArtwork;
    const out: HomeVmArtwork[] = [];
    for (let i = 0; i < 6; i++) {
      const icon = value(data, `${kind}Icon${i}`) || fallback[i].icon;
      const rawId = value(data, `${kind}Image${i}`);
      if (!HOME_VM_ICONS.includes(icon as HomeVmArtwork["icon"])) return null;
      let mediaId: number | null = null;
      if (rawId && rawId !== "icon") {
        mediaId = Number(rawId);
        if (!Number.isInteger(mediaId) || mediaId < 1 || !await prisma.media.findFirst({ where: { id: mediaId, mimeType: { startsWith: "image/" } }, select: { id: true } })) return null;
      }
      out.push({ icon: icon as HomeVmArtwork["icon"], mediaId, image: null });
    }
    return out;
  };
  const missionArtwork = await parseArt("mission"), visionArtwork = await parseArt("vision");
  if (!missionArtwork || !visionArtwork) return { error: "Choose a listed icon and an image from the media library." };
  const selectedImages = [...missionArtwork, ...visionArtwork].map((item) => item.mediaId).filter((id): id is number => id !== null);
  if (new Set(selectedImages).size !== selectedImages.length) return { error: "Use each artwork image only once across the mission and vision illustrations." };
  const settings: HomeVisionMissionVisuals = { ...DEFAULT, motion: motion as HomeVisionMissionVisuals["motion"], palette: palette as HomeVisionMissionVisuals["palette"], background: "none", showRidges: false, showPeak: false, showTrail: false, showFlag: false, showVisionRings: false, missionArtwork, visionArtwork };
  const content = JSON.stringify(settings), previous = await prisma.siteContent.findUnique({ where: { key: KEY }, select: { content: true } });
  if (previous?.content === content) return { ok: true, message: "No changes to save." };
  await prisma.siteContent.upsert({ where: { key: KEY }, create: { key: KEY, title: "Homepage Vision & Mission visual settings", content }, update: { content } });
  const { ipAddress } = await getClientInfo(); await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: KEY, details: "Updated homepage Vision & Mission visuals", ipAddress });
  updateTag(CACHE_TAGS.siteContent); refresh(); return { ok: true, message: "Saved. The Vision & Mission visuals are updated." };
}
export async function resetHomeVisionMissionVisuals() {
  const admin = await requireAdmin(); const { count } = await prisma.siteContent.deleteMany({ where: { key: KEY } }); if (!count) return;
  const { ipAddress } = await getClientInfo(); await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: KEY, details: "Restored default homepage Vision & Mission visuals", ipAddress });
  updateTag(CACHE_TAGS.siteContent); refresh();
}
