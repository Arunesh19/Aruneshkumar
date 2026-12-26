
import {
  CalendarDays,
  MapPin,
  Award,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import education from "../data/education";

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <SectionHeading
          eyebrow="MY ACADEMIC BACKGROUND"
          title="Education"
          description="My academic journey and educational qualifications."
        />

        <div className="education-timeline">
          {education.map((item, index) => {
            const EducationIcon = item.icon;

            return (
              <article
                className="education-card glass-card"
                key={item.id}
              >
                <div className="education-timeline-marker">
                  <div className="education-icon">
                    <EducationIcon size={23} />
                  </div>
                </div>

                <div className="education-content">
                  <div className="education-header">
                    <div>
                      <span className="education-number">
                        EDUCATION 0{index + 1}
                      </span>

                      <h3>{item.degree}</h3>
                      <h4>{item.field}</h4>
                    </div>

                    <div className="education-score">
                      <Award size={17} />
                      <span>{item.scoreLabel}</span>
                      <strong>{item.score}</strong>
                    </div>
                  </div>

                  <div className="education-institution">
                    {item.institution}
                  </div>

                  <div className="education-meta">
                    <span>
                      <CalendarDays size={16} />
                      {item.period}
                    </span>

                    <span>
                      <MapPin size={16} />
                      {item.location}
                    </span>
                  </div>

                  <p className="education-description">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
