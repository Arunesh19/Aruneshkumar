
import {
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import experience from "../data/experience";

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="MY PROFESSIONAL JOURNEY"
          title="Experience"
          description="My professional experience and the work I have contributed to."
        />

        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-card glass-card" key={item.id}>
              <div className="experience-header">
                <div className="experience-icon">
                  <BriefcaseBusiness size={24} />
                </div>

                <div className="experience-title">
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                </div>

                <span className="experience-type">
                  {item.type}
                </span>
              </div>

              <div className="experience-meta">
                <span>
                  <CalendarDays size={16} />
                  {item.period}
                </span>

                <span>
                  <MapPin size={16} />
                  {item.location}
                </span>
              </div>

              <p className="experience-description">
                {item.description}
              </p>

              <div className="experience-projects">
                {item.projects.map((project) => (
                  <div
                    className="experience-project"
                    key={project.name}
                  >
                    <h4>{project.name}</h4>

                    <p>{project.details}</p>

                    <div className="experience-tech">
                      {project.technologies.map((technology) => {
                        const TechnologyIcon = technology.icon;

                        return (
                          <span key={technology.name}>
                            <TechnologyIcon
                              className="experience-tech-icon"
                              aria-hidden="true"
                            />

                            {technology.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
