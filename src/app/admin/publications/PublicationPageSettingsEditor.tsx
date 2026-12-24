import Image from "next/image";
import type { MediaItem } from "@/lib/admin/media";
import { MAX_PAGE_CARDS, MAX_PAGE_LINKS, type PublicationPageSettings, type PublicationSettingsPage } from "@/lib/content/publication-page-settings";
import SaveForm from "../SaveForm";
import ImagePicker from "../ImagePicker";
import { resetPublicationPageSettings, savePublicationPageSettings } from "../publication-page-settings-actions";

/*
 * One page's buttons, links and "About" cards (Admin → Publications). Page
 * wording itself is edited in Page wording; photos for the banner and the
 * collection header are in "Images inside the pages".
 */
export default function PublicationPageSettingsEditor({
  page,
  title,
  settings,
  defaultCards,
  library,
}: {
  page: PublicationSettingsPage;
  title: string;
  settings: PublicationPageSettings;
  /** the page's current wording for its cards, shown until the first save */
  defaultCards: { title: string; description: string }[];
  library: MediaItem[];
}) {
  const images = library.filter((m) => m.mimeType.startsWith("image/"));
  const cards = settings.configured ? settings.cards : defaultCards.map((c) => ({ ...c, mediaId: null as number | null, image: null as string | null }));
  const cardSlots = Array.from({ length: MAX_PAGE_CARDS }, (_, i) => cards[i]);
  const linkSlots = Array.from({ length: MAX_PAGE_LINKS }, (_, i) => settings.domainLinks[i]);

  return (
    <section className="admin-embedded" aria-labelledby={`pps-${page}`}>
      <div className="admin-card-head">
        <div>
          <h3 id={`pps-${page}`}>{title}: buttons, links and cards</h3>
          <p className="admin-card-sub admin-collection-sub">
            Choose where the buttons go, the links under the middle card, and the cards in the About section (one to six, each with an
            optional photo from the Media library; without a photo the card keeps its drawing). The page&apos;s words are in Page wording.
          </p>
        </div>
      </div>
      <SaveForm action={savePublicationPageSettings} submitLabel="Save page settings">
        <input type="hidden" name="page" value={page} />

        <fieldset className="admin-fieldset">
          <legend>Buttons</legend>
          <div className="admin-field-grid">
            <div className="admin-field"><label htmlFor={`${page}-hero-1`}>First banner button goes to</label><input id={`${page}-hero-1`} name="heroPrimaryHref" defaultValue={settings.heroPrimaryHref} required /></div>
            <div className="admin-field"><label htmlFor={`${page}-hero-2`}>Second banner button goes to</label><input id={`${page}-hero-2`} name="heroSecondaryHref" defaultValue={settings.heroSecondaryHref} required /></div>
            <div className="admin-field"><label htmlFor={`${page}-contact`}>Empty-list button goes to</label><input id={`${page}-contact`} name="contactHref" defaultValue={settings.contactHref} required /></div>
          </div>
          <small className="admin-help">Use a page (/contact), a section on this page (#blog-library), a web address (https://…) or mailto:…</small>
        </fieldset>

        <fieldset className="admin-fieldset">
          <legend>Links under the middle card</legend>
          {linkSlots.map((link, i) => (
            <div className="admin-field-grid" key={i}>
              <label className="admin-check"><input type="checkbox" name={`link_active_${i}`} defaultChecked={!!link} /> Show link {i + 1}</label>
              <div className="admin-field"><label htmlFor={`${page}-ln-${i}`}>Name</label><input id={`${page}-ln-${i}`} name={`link_name_${i}`} defaultValue={link?.name ?? ""} maxLength={40} /></div>
              <div className="admin-field"><label htmlFor={`${page}-lh-${i}`}>Goes to</label><input id={`${page}-lh-${i}`} name={`link_href_${i}`} defaultValue={link?.href ?? ""} /></div>
            </div>
          ))}
        </fieldset>

        {cardSlots.map((card, i) => (
          <fieldset className="admin-fieldset" key={i}>
            <legend>Card {i + 1}</legend>
            <label className="admin-check"><input type="checkbox" name={`card_active_${i}`} defaultChecked={!!card} /> Show this card</label>
            <div className="admin-field-grid">
              <div className="admin-field"><label htmlFor={`${page}-ct-${i}`}>Title</label><input id={`${page}-ct-${i}`} name={`card_title_${i}`} defaultValue={card?.title ?? ""} maxLength={100} /></div>
            </div>
            <ImagePicker
              id={`${page}-card-${i}`}
              name={`card_image_${i}`}
              legend="Photo (optional)"
              help="Choose a photo from the gallery or upload a new one. Without a photo the card keeps its drawing. Save the page settings to keep your choice."
              noneTile="Drawing"
              noneLabel="Use the drawing"
              images={images}
              chosen={card?.mediaId ?? null}
            />
            <div className="admin-field"><label htmlFor={`${page}-cx-${i}`}>Text</label><textarea id={`${page}-cx-${i}`} name={`card_text_${i}`} defaultValue={card?.description ?? ""} rows={3} maxLength={600} /></div>
            {card?.image && <Image className="admin-research-art-preview" src={card.image} alt="" width={48} height={48} />}
          </fieldset>
        ))}
        <small className="admin-help">Keep at least one card. Cards appear in this order. Turn a card off to hide it.</small>
      </SaveForm>
      <form action={resetPublicationPageSettings} className="admin-form-actions">
        <input type="hidden" name="page" value={page} />
        <button type="submit" className="admin-button is-secondary">Restore the original buttons, links and cards</button>
      </form>
    </section>
  );
}
