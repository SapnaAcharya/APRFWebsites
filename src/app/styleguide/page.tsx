import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import IconCircle from "@/components/ui/IconCircle";
import {
  EconomicIcon,
  SocialIcon,
  EnvironmentalIcon,
} from "@/components/home/domainIcons";

/*
 * Style guide: every shared building block and design token on one page,
 * for developers to check and copy from. Only available while developing
 * (npm run dev); on the live site this address shows "page not found".
 */
export const metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const COLOURS = [
  ["--ui-brand", "Brand green (logo)"],
  ["--ui-brand-ink", "Green text & buttons"],
  ["--ui-deep", "Deep green (banners)"],
  ["--ui-dark", "Dark green (headings)"],
  ["--ui-mint", "Mint (lines on dark)"],
  ["--ui-mint-soft", "Soft mint (text on dark)"],
  ["--ui-neutral", "Warm off-white"],
  ["--ui-text-muted", "Muted text"],
  ["--ui-economic", "Economic domain"],
  ["--ui-social", "Social domain"],
  ["--ui-environmental", "Environmental domain"],
];

export default function StyleGuidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main>
      <PageHero
        label="Design system"
        title="APRF style guide."
        accent="One look, every page."
        intro="The shared colours, type and building blocks. Use these instead of writing new styles."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Style guide" }]}
        actions={
          <>
            <Button href="#colours">See the colours</Button>
            <Button href="/" variant="ghost">Back to site</Button>
          </>
        }
      />

      <section className="ui-section" id="colours">
        <div className="ui-container">
          <SectionHeading
            label="Tokens"
            title="Colours with"
            accent="a meaning."
            intro="Each colour has one job. Domain colours always mean the same research domain."
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 16 }}>
            {COLOURS.map(([v, name]) => (
              <div key={v} style={{ border: "1px solid var(--ui-border)", borderRadius: "var(--ui-radius-md)", overflow: "hidden", background: "#fff" }}>
                <div style={{ height: 72, background: `var(${v})` }} />
                <div style={{ padding: 12, fontSize: 13 }}>
                  <strong>{name}</strong>
                  <br />
                  <code style={{ color: "var(--ui-text-muted)" }}>{v}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ui-section is-neutral">
        <div className="ui-container">
          <SectionHeading label="Building blocks" title="Buttons and" accent="icons." align="center" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginBottom: 40 }}>
            <Button href="#">Primary</Button>
            <Button href="#" variant="secondary">Secondary</Button>
          </div>
          <div style={{ display: "flex", gap: 20, justifyContent: "center" }}>
            <IconCircle tone="economic" label="Economic"><EconomicIcon /></IconCircle>
            <IconCircle tone="social" label="Social"><SocialIcon /></IconCircle>
            <IconCircle tone="environmental" label="Environmental"><EnvironmentalIcon /></IconCircle>
            <IconCircle size={72}><EnvironmentalIcon /></IconCircle>
          </div>
        </div>
      </section>

      <section className="ui-section is-dark ui-on-dark">
        <div className="ui-container">
          <SectionHeading
            label="On dark"
            title="The same pieces"
            accent="on deep green."
            intro="Wrap a dark section in “ui-on-dark” and labels, headings and icons switch colour by themselves."
          />
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <IconCircle tone="economic"><EconomicIcon /></IconCircle>
            <IconCircle tone="social"><SocialIcon /></IconCircle>
            <IconCircle tone="environmental"><EnvironmentalIcon /></IconCircle>
            <Button href="#" variant="ghost">Ghost button</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
