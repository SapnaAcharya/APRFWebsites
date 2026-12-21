"use server";

import { updateTag } from "next/cache";
import { prisma } from "@/app/lib/prisma";
import { requireAdmin } from "@/lib/auth/session";
import { getClientInfo, logAudit } from "@/lib/auth/security";
import { CACHE_TAGS } from "@/lib/db/queries";
import type { SaveState } from "./content-actions";

/* Office hours and map position for the Contact page, stored in SiteContent
   as contact.hours, contact.map.latitude and contact.map.longitude. A field
   left empty removes its row, and the Contact page then leaves that part out. */
const KEYS = {
  hours: { key: "contact.hours", title: "Office hours" },
  latitude: { key: "contact.map.latitude", title: "Office map latitude" },
  longitude: { key: "contact.map.longitude", title: "Office map longitude" },
} as const;

export async function saveContactLocation(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const admin = await requireAdmin();

  const hours = String(formData.get("hours") ?? "").replace(/\r\n/g, "\n").trim();
  const latText = String(formData.get("latitude") ?? "").trim();
  const lngText = String(formData.get("longitude") ?? "").trim();

  if (hours.length > 300) return { error: "Office hours are too long (maximum 300 characters)." };
  if ((latText === "") !== (lngText === "")) return { error: "Enter both latitude and longitude, or leave both empty." };

  let lat = "";
  let lng = "";
  if (latText !== "") {
    const la = Number(latText);
    const lo = Number(lngText);
    if (!Number.isFinite(la) || la < -90 || la > 90) return { error: "Latitude must be a number between -90 and 90." };
    if (!Number.isFinite(lo) || lo < -180 || lo > 180) return { error: "Longitude must be a number between -180 and 180." };
    lat = String(la);
    lng = String(lo);
  }

  for (const [field, value] of [["hours", hours], ["latitude", lat], ["longitude", lng]] as const) {
    const { key, title } = KEYS[field];
    if (value === "") await prisma.siteContent.deleteMany({ where: { key } });
    else await prisma.siteContent.upsert({ where: { key }, create: { key, title, content: value }, update: { content: value } });
  }

  const { ipAddress } = await getClientInfo();
  await logAudit({ adminId: admin.id, action: "UPDATE", entity: "SiteContent", entityId: "contact.location", details: "Updated office hours and map", ipAddress });

  updateTag(CACHE_TAGS.siteContent);
  return { ok: true, message: "Saved. The Contact page is updated." };
}
