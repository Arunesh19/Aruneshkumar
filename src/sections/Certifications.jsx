import { Award, ExternalLink } from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import certifications from "../data/certifications";

export default function Certifications() {
  return (
    <section
      className="section certifications-section"
      id="certifications"
    >
      <div className="container">
        <SectionHeading
          eyebrow="MY ACHIEVEMENTS"
          title="Certifications"
          description="Certifications and learning achievements that reflect my continuous learning journey."
        />

        <div className="certifications-grid">
          {certifications.map((certificate) => (
            <article
              className="certification-card glass-card"
              key={certificate.id}
            >
              <a
                href={certificate.image}
                target="_blank"
                rel="noreferrer"
                className="certification-image-wrapper"
                aria-label={`View ${certificate.title} certificate`}
              >
                <img
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  className="certification-image"
                  loading="lazy"
                />

                <span className="certification-view">
                  <ExternalLink size={17} />
                  View Certificate
                </span>
              </a>

              <div className="certification-content">
                <div className="certification-icon">
                  <Award size={21} />
                </div>

                <div className="certification-details">
                  <h3>{certificate.title}</h3>
                  <p>{certificate.organization}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}