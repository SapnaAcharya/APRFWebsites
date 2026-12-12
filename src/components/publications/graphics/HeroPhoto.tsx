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
 * Photo requirements and credits: public/images/publication/hero/README.md
 * Styles: .pub-hero-photo in src/styles/pages/publications/breadcrumb.css.
 */

export type HeroPhotoName =
  | "library"
  | "research"
  | "policy"
  | "perspectives"
  | "updates";

export default function HeroPhoto({ name }: { name: HeroPhotoName }) {
  return (
    <div
      className={`pub-hero-photo photo-${name}`}
      style={{ backgroundImage: `url(/images/publication/hero/${name}.jpg)` }}
      aria-hidden="true"
    />
  );
}
