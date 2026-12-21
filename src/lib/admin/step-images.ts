import "server-only";

import { prisma } from "@/app/lib/prisma";

/** SiteContent key holding the Media id chosen for a "How APRF works" step. */
export const stepImageKey = (stepKey: string) => `home.step.image.${stepKey}`;

export const STEP_ICON_NAMES = ["research", "consulting", "dialogue", "policy", "partner"] as const;
export type StepIconName = (typeof STEP_ICON_NAMES)[number];
/** The drawn icon a step uses (unknown keys fall back to "research", as on the homepage). */
export const stepIconName = (key: string): StepIconName =>
  (STEP_ICON_NAMES as readonly string[]).includes(key) ? (key as StepIconName) : "research";

/** Chosen Media id per "How APRF works" step key (uncached, for the admin editor). */
export async function getStepImageChoices(): Promise<Map<string, number>> {
  const rows = await prisma.siteContent.findMany({
    where: { key: { startsWith: "home.step.image." } },
    select: { key: true, content: true },
  });
  return new Map(
    rows
      .map((r) => [r.key.replace("home.step.image.", ""), Number(r.content)] as const)
      .filter(([, id]) => Number.isInteger(id)),
  );
}
