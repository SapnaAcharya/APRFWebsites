export default function ComingSoonPage({
  category,
  description,
  note,
}: {
  category: string;
  description: string;
  /** {category} is replaced by the title in lower case */
  note: string;
}) {
  return (
    <section className="section">
      <div className="container">
        <span className="section-label">{category}</span>
        <h1 className="section-heading">{category}</h1>
        <p className="section-description">{description}</p>
        <p className="section-description">{note.replace("{category}", category.toLowerCase())}</p>
      </div>
    </section>
  );
}
