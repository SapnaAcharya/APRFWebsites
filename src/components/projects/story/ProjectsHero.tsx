import Image from "next/image";
import Link from "next/link";
import ReadAlong from "@/components/motion/ReadAlong";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { projectPages, type ProjectPageKey } from "./projectPages";
import { applyText } from "@/lib/content/page-text";
import type { ContentMap } from "@/lib/content/text";
import { animAttr, type SlotImage } from "@/lib/media/slots";

/*
 * Projects page hero (Ongoing and Completed): the same compact page header
 * as the policy research pages: breadcrumb, label, title that reads in word
 * by word, one intro line and two actions, over a photo.
 * Content: projectPages.ts. Styles: .oh-* in src/app/projects/projects-story.css.
 */
/* `saved`: wording edits from Admin → Page wording → Projects (SiteContent "page.projects.*").
   `photo`: the banner chosen in Admin → Projects → Page banners (image slot
   "projects.<page>.hero"). The default photo keeps its tuned position; a
   chosen photo is centred. */
export default function ProjectsHero({ page, saved, photo }: { page: ProjectPageKey; saved: ContentMap; photo?: SlotImage }) {
  const { hero } = applyText(projectPages[page], saved, `page.projects.${page}`);
  const custom = photo?.customised === true;
  const titleId = `${page}-hero-title`;

  return (
    <section className="oh" aria-labelledby={titleId}>
      {/* Decorative backdrop. A green overlay on the text side keeps the
          text readable. */}
      <div className="oh-photo" aria-hidden="true" data-img-anim={animAttr(photo?.animation)}>
        <Image
          src={custom ? photo.src : hero.image}
          alt=""
          fill
          preload
          sizes="100vw"
          style={{ objectPosition: custom ? "50% 50%" : hero.imagePosition }}
          unoptimized /* served as is; re-encoding would soften it */
        />
      </div>

      <div className="container oh-container">
        <nav className="oh-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/projects">{hero.parentCrumb}</Link></li>
            <li><span aria-current="page">{hero.crumb}</span></li>
          </ol>
        </nav>

        <p className="oh-label">
          <span aria-hidden="true" />
          {hero.label}
        </p>

        <ReadAlong as="h1" id={titleId} text={hero.title} trigger="load" delay={250} />

        <ReadAlong className="oh-subtitle" text={hero.subtitle} trigger="load" delay={700} />

        <div className="oh-actions">
          <a href="#project-list" className="oh-primary">
            {hero.primary}
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <Link href="/contact" className="oh-secondary">
            {hero.secondary}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
