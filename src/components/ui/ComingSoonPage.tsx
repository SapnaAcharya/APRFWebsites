export default function ComingSoonPage({
  category,
  description,
}: {
  category: string;
  description: string;
}) {
  return (
    <section className="section">
      <div className="container">
        <span className="section-label">{category}</span>
        <h1 className="section-heading">{category}</h1>
        <p className="section-description">{description}</p>
        <p className="section-description">
          Verified {category.toLowerCase()} and related resources will be
          published here as they become available. Please check back for updates.
        </p>
      </div>
    </section>
  );
}
