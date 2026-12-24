"use client";

import { useHeroAnimation, useHeroPhoto } from "../PublicationsContext";
import { animAttr } from "@/lib/media/slots";

/*
 * Background photo for a publication hero, in the same pattern as the
 * Policy Research heroes: a full-width photo with a green fade on the text
 * side. Pages in the same family share one photo.
 *
 * Photos live in public/images/publication/hero/ with these fixed names:
 *   library.jpg       Publications landing
 *   research.jpg      Research Articles, Journals, Reports, Review Papers
 *   policy.jpg        Policy Briefs, Policy Recommendations
 *   perspectives.jpg  Opinions and Views, Perspective Papers
 *   updates.jpg       APRF Bulletin, Study Reports and Blogs
 * Until a file is added, the hero keeps its plain dark background.
 * Admin → Publications → Page banners can replace each family's photo with
 * a Media library image (image slots "publications.hero.<name>", read by
 * the publications layout and shared through PublicationsContext).
 * Photo requirements and credits: public/images/publication/hero/README.md
 * Styles: .pub-hero-photo in src/styles/pages/publications/breadcrumb.css.
 */

export type HeroPhotoName =
  | "library"
  | "research"
  | "policy"
  | "policy-briefs"
  | "research-articles"
  | "research-journals"
  | "research-reports"
  | "review-papers"
  | "policy-recommendations"
  | "opinions-and-views"
  | "perspective-papers"
  | "aprf-bulletin"
  | "study-reports"
  | "blogs"
  | "perspectives"
  | "updates";

/*
 * `fallback`: a page with its own banner (policy-briefs) uses the family's
 * photo and animation until its own is chosen in the admin.
 */
export default function HeroPhoto({ name, fallback }: { name: HeroPhotoName; fallback?: HeroPhotoName }) {
  const ownPhoto = useHeroPhoto(name);
  const familyPhoto = useHeroPhoto(fallback ?? name);
  const ownAnimation = useHeroAnimation(name);
  const familyAnimation = useHeroAnimation(fallback ?? name);
  const chosen = ownPhoto ?? familyPhoto;
  // the animation follows the photo that is showing
  const animation = ownPhoto ? ownAnimation : familyAnimation;
  return (
    <div
      className={`pub-hero-photo photo-${fallback ?? name}`}
      data-img-anim={animAttr(animation)}
      style={{ backgroundImage: chosen ? `url(${JSON.stringify(chosen)})` : `url(/images/publication/hero/${fallback ?? name}.opt.webp)` }}
      aria-hidden="true"
    />
  );
}
