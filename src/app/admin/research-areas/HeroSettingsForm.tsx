import { getPageText } from "@/lib/db/page-text";
import { getHeroSettings, heroTextDefaults } from "@/lib/db/hero-settings";
import { POLICY_RESEARCH_TEXT_PREFIX, policyResearchText } from "@/content/pages/policy-research";
import type { MediaItem } from "@/lib/admin/media";
import { IMAGE_ANIMATIONS, animationsFor, defaultAnimation, type ImageAnimationId } from "@/lib/media/slots";
import {
  DEFAULT_FOCUS,
  DEFAULT_LINKS,
  DEFAULT_OVERLAY,
  HERO_DOMAIN_NAMES,
  HERO_LINK_SUGGESTIONS,
  HERO_PAGE_SUGGESTIONS,
  HERO_TEXT_FIELDS,
  type HeroDomain,
} from "@/lib/hero-settings";
import SaveForm from "../SaveForm";
import ImagePicker from "../ImagePicker";
import { saveHeroSettings } from "../hero-settings-actions";
import HeroSettingsFields from "./HeroSettingsFields";

/**
 * Everything in one Policy Research domain hero, shared by all three
 * domains: wording, button labels and links, banner photo, focal point and
 * overlay, saved together by saveHeroSettings(); plus a confirmed reset.
 * The wording fields edit the same SiteContent keys as Page wording.
 */
export default async function HeroSettingsForm({
  domain,
  photo,
  chosenImageId,
  animation,
  library,
}: {
  domain: HeroDomain;
  /** the banner photo now shown on the page */
  photo: string;
  /** the Media id chosen for the banner, or null for the default photo */
  chosenImageId: number | null;
  /** the banner animation now saved (or the default) */
  animation: ImageAnimationId;
  library: MediaItem[];
}) {
  const [page, settings] = await Promise.all([
    getPageText(`${POLICY_RESEARCH_TEXT_PREFIX}.${domain}`, policyResearchText[domain]),
    getHeroSettings(domain),
  ]);
  const defaults = heroTextDefaults(domain);
  const name = HERO_DOMAIN_NAMES[domain];
  const id = `hero-${domain}`;
  const text = HERO_TEXT_FIELDS.slice(0, 4);
  const buttons = [
    { field: "primaryAction", href: "primaryHref", link: settings.links.primary, fallback: DEFAULT_LINKS[domain].primary, title: "Primary button", icon: "↓" },
    { field: "secondaryAction", href: "secondaryHref", link: settings.links.secondary, fallback: DEFAULT_LINKS[domain].secondary, title: "Secondary button", icon: "↗" },
  ] as const;

  const textInput = (field: (typeof HERO_TEXT_FIELDS)[number]) => (
    <div className="admin-field" key={field.field}>
      <label htmlFor={`${id}-${field.field}`}>{field.label}</label>
      <input
        id={`${id}-${field.field}`}
        name={field.field}
        type="text"
        defaultValue={page.hero[field.field]}
        maxLength={field.max}
        aria-describedby={`${id}-${field.field}-help`}
      />
      <small id={`${id}-${field.field}-help`} className="admin-help">
        Default: “{defaults[field.field]}”. Leave empty to use it. Up to {field.max} characters.
      </small>
    </div>
  );

  return (
    <div className="admin-hero-manager">
      <SaveForm action={saveHeroSettings} submitLabel={`Save ${name} hero`} className="admin-hero-form">
        <input type="hidden" name="domain" value={domain} />

        <fieldset className="admin-fieldset">
          <legend>1. Hero text content</legend>
          <small className="admin-help">The same wording as Page wording → Policy Research; saving here updates both.</small>
          {text.map(textInput)}
        </fieldset>

        <fieldset className="admin-fieldset">
          <legend>2. CTA button settings</legend>
          <small className="admin-help">
            The buttons keep their design and arrow. A link can be a section of this page (#name), a page of the site (/contact),
            a secure web address (https://…) or mailto:….
          </small>
          <datalist id={`${id}-links`}>
            {[...HERO_LINK_SUGGESTIONS[domain], ...HERO_PAGE_SUGGESTIONS].map((s) => (
              <option key={s.href} value={s.href} label={s.label} />
            ))}
          </datalist>
          {buttons.map((b) => {
            const label = HERO_TEXT_FIELDS.find((f) => f.field === b.field)!;
            return (
              <div className="admin-hero-button" key={b.field}>
                <h4>
                  {b.title} <span aria-hidden="true">{b.icon}</span>
                </h4>
                <div className="admin-field-row">
                  {textInput(label)}
                  <div className="admin-field">
                    <label htmlFor={`${id}-${b.href}`}>Destination URL</label>
                    <input
                      id={`${id}-${b.href}`}
                      name={b.href}
                      type="text"
                      inputMode="url"
                      list={`${id}-links`}
                      defaultValue={b.link}
                      maxLength={500}
                      spellCheck={false}
                      aria-describedby={`${id}-${b.href}-help`}
                    />
                    <small id={`${id}-${b.href}-help`} className="admin-help">
                      Default: {b.fallback}. Leave empty to use it.
                    </small>
                  </div>
                </div>
              </div>
            );
          })}
        </fieldset>

        <ImagePicker
          id={`${id}-image`}
          name="imageId"
          legend="3. Background image"
          help="The photo behind the hero. Choose from the gallery or upload one here (a wide landscape photo, at least 1600 px wide). The default is the current photo."
          noneTile="Default"
          noneLabel="Default photo"
          images={library.filter((m) => m.mimeType.startsWith("image/"))}
          chosen={chosenImageId}
        />

        <div className="admin-field">
          <label htmlFor={`${id}-animation`}>Banner animation</label>
          <select id={`${id}-animation`} name="animation" defaultValue={animation} aria-describedby={`${id}-animation-help`}>
            {(animationsFor(`research.${domain}.hero`) ?? []).map((option) => (
              <option key={option} value={option}>
                {IMAGE_ANIMATIONS[option].label}
                {option === defaultAnimation(`research.${domain}.hero`) ? " (current look)" : ""}
              </option>
            ))}
          </select>
          <small id={`${id}-animation-help`} className="admin-help">
            How the banner photo appears when the page opens. Visitors who ask their device for less motion always see it still.
          </small>
        </div>

        <div className="admin-hero-appearance">
          <h3 className="admin-hero-section-title">4. Banner appearance settings</h3>
          <HeroSettingsFields
            id={id}
            photo={photo}
            initial={{ focus: settings.focus, overlay: settings.overlay }}
            defaults={{ focus: DEFAULT_FOCUS[domain], overlay: DEFAULT_OVERLAY }}
          />
        </div>
      </SaveForm>

      <SaveForm action={saveHeroSettings} submitLabel={`Reset ${name} hero to defaults`} className="admin-hero-reset">
        <input type="hidden" name="domain" value={domain} />
        <input type="hidden" name="intent" value="reset" />
        <label className="admin-check">
          <input type="checkbox" name="confirm" value="yes" required />
          Put the {name} hero back to its original text, links, photo and look. Saved changes are removed.
        </label>
      </SaveForm>
    </div>
  );
}
