import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import PlayInView from "./PlayInView";
import { withEm } from "@/lib/content/accent";
import type { AboutText } from "@/content/pages/about";
import type { AboutMessageSettings } from "@/lib/content/about-message-settings";

/*
 * The Executive Director's message on the About page: a portrait card (photo
 * from the Media library, or a drawn portrait) with the name and title, and
 * the letter beside it with an optional large quote. Wording is page text
 * "page.about.message.*"; the look (shown, layout, portrait, quote, motion)
 * is the "about.message.settings" row (Admin → About Us → Executive
 * Director's message). Styles: .am-* in src/app/about/about-story.css.
 */

/** Drawn portrait shown until the admin chooses a photo. */
function PortraitDrawing() {
  return (
    <svg viewBox="0 0 200 250" className="am-silhouette" aria-hidden="true">
      <circle cx="100" cy="92" r="38" />
      <path d="M26 250 Q26 160 100 160 Q174 160 174 250 Z" />
    </svg>
  );
}

export default function AboutMessage({ labels, settings }: { labels: AboutText["message"]; settings: AboutMessageSettings }) {
  if (!settings.visible) return null;
  const paragraphs = labels.paragraphs.filter((p) => p.trim());
  const quote = settings.showQuote ? labels.quote.trim() : "";
  const withCard = settings.layout !== "letter-only";

  const signature = (
    <p className="am-sign">
      <span className="am-name">{labels.name}</span>
      <span className="am-role">{labels.role}</span>
      <span className="am-org">{labels.organisation}</span>
    </p>
  );

  return (
    <section className="ui-section am" id="message" aria-labelledby="am-title" data-am-motion={settings.motion}>
      <div className="ui-container">
        <PlayInView className={`am-grid is-${settings.layout.replace("portrait-", "").replace("letter-only", "solo")}`} amount={0.12}>
          {withCard && (
            <aside className="am-card">
              <div className="am-portrait">
                {settings.portrait ? (
                  <Image src={settings.portrait} alt={settings.portraitAlt} fill sizes="(max-width: 900px) 70vw, 320px" />
                ) : (
                  <PortraitDrawing />
                )}
              </div>
              {signature}
            </aside>
          )}
          <div className="am-letter">
            <SectionHeading id="am-title" title={withEm(labels.heading)} />
            {quote && (
              <blockquote className="am-quote">
                <p>{quote}</p>
              </blockquote>
            )}
            <div className="am-body">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {!withCard && signature}
          </div>
        </PlayInView>
      </div>
    </section>
  );
}
