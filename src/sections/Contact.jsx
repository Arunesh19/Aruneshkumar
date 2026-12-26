
import { useState } from "react";

import {
  ArrowUpRight,
  Send,
  Mail,
  MessageCircle,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import contactInfo from "../data/contact";
import personalInfo from "../data/personal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Hello Aruneshkumar,\n\n${formData.message}\n\nRegards,\n${formData.name}\n${formData.email}`
    );

    const mailtoLink = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Let's Connect"
          description="Have an opportunity or want to discuss something? Feel free to get in touch."
        />

        <div className="contact-layout">
          {/* Contact Information */}

          <div className="contact-info-column">
            <div className="contact-intro glass-card">
              <div className="contact-intro-icon">
                <MessageCircle size={26} />
              </div>

              <h3>Let's start a conversation.</h3>

              <p>
                I'm open to discussing software development
                opportunities, projects and professional connections.
                Feel free to reach out.
              </p>

              <a
                href={`mailto:${personalInfo.email}`}
                className="contact-email-link"
              >
                <Mail size={17} />
                Send me an email
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="contact-details">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <div className="contact-detail-icon">
                      <Icon size={20} />
                    </div>

                    <div className="contact-detail-text">
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>

                    {item.href && (
                      <ArrowUpRight
                        size={17}
                        className="contact-detail-arrow"
                      />
                    )}
                  </>
                );

                return item.href ? (
                  <a
                    href={item.href}
                    className="contact-detail glass-card"
                    key={item.id}
                    target={
                      item.label === "Email" ? undefined : "_blank"
                    }
                    rel="noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    className="contact-detail glass-card"
                    key={item.id}
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}

          <form
            className="contact-form glass-card"
            onSubmit={handleSubmit}
          >
            <div className="contact-form-heading">
              <h3>Send a Message</h3>
              <p>Fill in the details below to get in touch.</p>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What is this regarding?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-button">
              Send Message
              <Send size={17} />
            </button>

            <p className="contact-form-note">
              This form opens your default email application to send
              the message.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
