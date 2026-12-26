
import {
  ArrowUpRight,
  ExternalLink,
  FolderCode,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

import { FaGithub as Github } from "react-icons/fa";

import SectionHeading from "../components/SectionHeading";
import projects from "../data/projects";

function ProjectCard({ project, index }) {
  return (
    <article className="project-card glass-card">
      {project.image ? (
        <div className="project-image-wrapper">
          <img
            src={project.image}
            alt={project.title}
            className="project-image"
            loading="lazy"
          />
          <span className="project-category">
            {project.category}
          </span>
        </div>
      ) : (
        <div className="project-placeholder">
          <FolderCode size={42} />
          <span>{project.category}</span>
        </div>
      )}

      <div className="project-content">
        <div className="project-number">
          PROJECT {String(index + 1).padStart(2, "0")}
        </div>

        <div className="project-title-row">
          <h3>{project.title}</h3>
          <FolderCode
            size={21}
            className="project-title-icon"
          />
        </div>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-highlights">
          <h4>Key Contributions</h4>

          <ul>
            {project.highlights.map((highlight, highlightIndex) => (
              <li key={highlightIndex}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="project-technologies">
          {project.technologies.map((technology) => {
            const TechnologyIcon = technology.icon;

            return (
              <span key={technology.name}>
                <TechnologyIcon
                  className="project-tech-icon"
                  aria-hidden="true"
                />
                {technology.name}
              </span>
            );
          })}
        </div>

        {(project.github || project.liveDemo) && (
          <div className="project-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                <Github size={17} />
                GitHub
                <ArrowUpRight size={15} />
              </a>
            )}

            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                <ExternalLink size={17} />
                Live Demo
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const professionalProjects = projects.filter(
    (project) => project.group === "professional"
  );

  const academicProjects = projects.filter(
    (project) => project.group === "academic"
  );

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="MY WORK"
          title="Projects"
          description="A collection of professional work and academic projects from my development journey."
        />

        {/* Professional Projects */}

        <div className="project-group">
          <div className="project-group-heading">
            <div className="project-group-icon">
              <BriefcaseBusiness size={22} />
            </div>

            <div>
              <h3>Professional Projects</h3>
              <p>Projects I worked on at Webdack Solutions LLP</p>
            </div>

            <span className="project-group-count">
              {String(professionalProjects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="projects-grid">
            {professionalProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Academic Projects */}

        <div className="project-group academic-project-group">
          <div className="project-group-heading">
            <div className="project-group-icon">
              <GraduationCap size={23} />
            </div>

            <div>
              <h3>Academic Projects</h3>
              <p>Projects developed during my college journey</p>
            </div>

            <span className="project-group-count">
              {String(academicProjects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="projects-grid">
            {academicProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={professionalProjects.length + index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
