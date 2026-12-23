import { PillarsIcon, CompassIcon, TargetIcon, RouteIcon, VisionIcon, type AprfIcon } from "./icons";
import { useStoryText } from "./StoryText";

/*
 * The About page tells one chain, the same everywhere on the page
 * (banner map, sticky progress map, section tags):
 *
 *   Pillars → Values → Objectives → Mission → Vision
 *   (stand on) (guided by) (what we do) (the path) (where it leads)
 *
 * Each step keeps one icon and one short role word, so a visitor can
 * follow the story from the pictures alone.
 */
export interface StoryStep {
  id: string; // section/element id on the page
  n: string; // "01"
  name: string;
  role: string;
  Icon: AprfIcon;
}

export const STORY: StoryStep[] = [
  { id: "mission", n: "01", name: "Mission", role: "Our path", Icon: RouteIcon },
  { id: "vision", n: "02", name: "Vision", role: "Where it leads", Icon: VisionIcon },
  { id: "core-pillars", n: "03", name: "Pillars", role: "What we stand on", Icon: PillarsIcon },
  { id: "values", n: "04", name: "Values", role: "What guides us", Icon: CompassIcon },
  { id: "objectives", n: "05", name: "Objectives", role: "What we do", Icon: TargetIcon },
];

/** The steps with their names and roles from Admin → Page wording → About. */
export function useStory(): StoryStep[] {
  const text = useStoryText();
  return STORY.map((s, i) => ({ ...s, name: text.steps[i]?.name ?? s.name, role: text.steps[i]?.role ?? s.role }));
}

/**
 * Small marker above a section heading: the step's icon, number and role,
 * matching the sticky progress map. Pass one or two step ids.
 */
export function StepTag({ ids, align = "center" }: { ids: string[]; align?: "left" | "center" }) {
  const story = useStory();
  const stepLabel = useStoryText().step;
  const steps = ids.map((id) => story.find((s) => s.id === id)!);
  return (
    <div className={`st-tag${align === "center" ? " is-center" : ""}`}>
      {steps.map((s) => (
        <span key={s.id} className="st-tag-icon" aria-hidden="true">
          <s.Icon size={18} strokeWidth={1.9} />
        </span>
      ))}
      <span className="st-tag-text">
        <b>{stepLabel} {steps.map((s) => Number(s.n)).join("–")}</b>
        {steps.map((s) => s.name).join(" & ")} · {steps.map((s) => s.role.toLowerCase()).join(", ")}
      </span>
    </div>
  );
}
