
import { Code2, Database, GraduationCap, Layers } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const highlights = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Building and maintaining web applications with modern frontend and backend technologies.",
  },
  {
    icon: Database,
    title: "Database Management",
    description:
      "Working with PostgreSQL, SQL queries and database operations.",
  },
  {
    icon: Layers,
    title: "Application Maintenance",
    description:
      "Enhancing existing applications, fixing issues and testing features.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "B.Tech in Artificial Intelligence and Data Science from Mepco Schlenk Engineering College.",
  },
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="about-container">
        <SectionHeading
          eyebrow="GET TO KNOW ME"
          title="About Me"
          description="A little introduction to my background and what I do."
        />

        <div className="about-layout">
          <div className="about-content glass-card">
            <h3>
              Building applications and solving
              <span className="accent-text"> real problems.</span>
            </h3>

            <p>
              I'm a Software Engineer at Webdack Solutions LLP,
              with professional experience in developing and
              maintaining web applications.
            </p>

            <p>
              My work includes application enhancements, backend
              operations, PostgreSQL database management, issue
              resolution and feature testing.
            </p>

            <p>
              I have worked with Ruby on Rails and JavaScript-based
              applications, and enjoy learning new technologies
              while improving my software development skills.
            </p>
          </div>

          <div className="about-highlights">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article className="about-card glass-card" key={item.title}>
                  <div className="about-card-icon">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
