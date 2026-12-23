import Image from "next/image";
import type { AboutText } from "@/content/pages/about";

type Person = { id: number; name: string; designation: string; biography: string | null; image: string | null; expertise: string | null };

export default function PeopleDirectory({ labels, people }: { labels: AboutText["team"]; people: Person[] }) {
  return (
    <section className="people-directory container">
      <header className="people-directory-heading">
        <span className="section-label">{labels.label}</span>
        <h1>{labels.title}</h1>
        <p>{labels.description}</p>
      </header>
      {people.length === 0 ? (
        <p className="people-directory-empty">{labels.empty}</p>
      ) : (
        <div className="people-directory-grid">
          {people.map((person) => (
            <article className="people-directory-card" key={person.id}>
              {person.image && <div className="people-directory-image"><Image src={person.image} alt={`Portrait of ${person.name}`} fill sizes="(max-width: 700px) 100vw, 320px" /></div>}
              <div className="people-directory-copy">
                <h2>{person.name}</h2>
                <p className="people-directory-role">{person.designation}</p>
                {person.biography && <p className="people-directory-bio">{person.biography}</p>}
                {person.expertise && <div className="people-directory-expertise"><strong>{labels.expertise}</strong><p>{person.expertise}</p></div>}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
