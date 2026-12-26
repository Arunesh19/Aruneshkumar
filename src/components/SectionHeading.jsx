
export default function SectionHeading({
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="section-heading">
      <span className="section-eyebrow">{eyebrow}</span>

      <h2>
        {title}
        <span className="accent-text">.</span>
      </h2>

      <p>{description}</p>
    </div>
  );
}
