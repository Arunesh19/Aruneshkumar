import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { FaGithub as GithubIcon, FaLinkedin as LinkedinIcon } from "react-icons/fa";
import personalInfo from "../data/personal";

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-eyebrow">
            <span className="status-dot"></span>
            Available for opportunities
          </span>

          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            {personalInfo.firstName}
            <br />
            <span className="accent-text">G.</span>
          </h1>

          <h2>{personalInfo.role}</h2>

          <p className="hero-description">
            {personalInfo.introduction}
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button button-primary">
              Explore my work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="button button-secondary">
              Contact me
            </a>

            <a
            href={personalInfo.resume}
            className="button button-resume"
            download="Aruneshkumar_G_Resume.pdf"
            >
            <Download size={18} />
            Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon size={21} />
            </a>

            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={21} />
            </a>

            <a href="#about" aria-label="Scroll to about section">
              <ArrowDown size={21} />
            </a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-image-glow"></div>

          <div className="hero-image-card glass-card">
            <img
              src={`${import.meta.env.BASE_URL}${personalInfo.profileImage.replace(/^\/+/, '')}`}
              alt="Portrait of Aruneshkumar"
              className="hero-image"
            />
          </div>

          <div className="hero-image-caption glass-card">
            <span>Based in</span>
            <strong>{personalInfo.location}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
