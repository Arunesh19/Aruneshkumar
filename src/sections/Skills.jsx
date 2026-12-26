import SectionHeading from "../components/SectionHeading";
import skills from "../data/skills";

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="MY TECHNICAL EXPERTISE"
          title="Skills & Technologies"
          description="Technologies, frameworks and tools I have worked with across software development."
        />

        <div className="skills-grid">
          {skills.map((skill) => {
            const CategoryIcon = skill.icon;

            return (
              <article className="skill-card glass-card" key={skill.id}>
                <div className="skill-card-header">
                  <div className="skill-icon">
                    <CategoryIcon size={23} />
                  </div>

                  <div className="skill-card-title">
                    <h3>{skill.title}</h3>
                    <p>{skill.description}</p>
                  </div>
                </div>

                <div className="skill-tags">
                  {skill.technologies.map((technology) => {
                    const TechnologyIcon = technology.icon;

                    return (
                      <span className="skill-tag" key={technology.name}>
                        <TechnologyIcon
                          className="technology-icon"
                          aria-hidden="true"
                        />
                        {technology.name}
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}