import { ArrowUp, Heart } from "lucide-react";
import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from "react-icons/fa";

import personalInfo from "../data/personal";
import navLinks from "../data/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              {personalInfo.name}
              <span className="accent-text">.</span>
            </a>

            <p>
              Software Engineer passionate about building
              and maintaining web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <div className="footer-links">
              {navLinks.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="footer-social">
            <h3>Connect With Me</h3>

            <div className="footer-social-links">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={19} />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={19} />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
              >
                <span>@</span>
              </a>
            </div>

            <p>{personalInfo.location}</p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>

          <p className="footer-credit">
            Made with <Heart size={14} /> and React
          </p>

          <a href="#home" className="footer-back-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
