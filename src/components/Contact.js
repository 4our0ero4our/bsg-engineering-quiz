"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: "📍",
      title: "Location",
      details: "Engineering Campus, University District",
      link: "#",
    },
    {
      icon: "📧",
      title: "Email",
      details: "info@bsgengineering.com",
      link: "mailto:info@bsgengineering.com",
    },
    {
      icon: "📱",
      title: "Phone",
      details: "+1 (555) 123-4567",
      link: "tel:+15551234567",
    },
    {
      icon: "🕒",
      title: "Office Hours",
      details: "Mon-Fri: 9AM-6PM",
      link: "#",
    },
  ];

  const socialLinks = [
    { name: "Facebook", icon: "📘", url: "#" },
    { name: "Twitter", icon: "🐦", url: "#" },
    { name: "LinkedIn", icon: "💼", url: "#" },
    { name: "Instagram", icon: "📷", url: "#" },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="contact-header">
          <h2 className="contact-title">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="contact-description">
            Have questions about our programs or want to join our community?
            We'd love to hear from you. Reach out to us through any of the
            channels below.
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info-section">
            <h3 className="contact-info-title">Contact Information</h3>
            <div className="contact-info-grid">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-info-card">
                  <div className="contact-info-icon">{info.icon}</div>
                  <div className="contact-info-content">
                    <h4 className="contact-info-name">{info.title}</h4>
                    <a href={info.link} className="contact-info-details">
                      {info.details}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div className="social-media-section">
              <h4 className="social-media-title">Follow Us</h4>
              <div className="social-media-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="social-media-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="social-media-icon">{social.icon}</span>
                    <span className="social-media-name">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <h3 className="contact-form-title">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="Your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="What's this about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  className="form-textarea"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              {submitStatus && (
                <div className={`submit-message ${submitStatus}`}>
                  {submitStatus === "success"
                    ? "Thank you! Your message has been sent successfully."
                    : "Sorry, there was an error sending your message. Please try again."}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary submit-btn"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .contact-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1.5rem;
        }

        .contact-description {
          font-size: 1.25rem;
          color: var(--gray-medium);
          max-width: 48rem;
          margin: 0 auto;
          line-height: 1.7;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
        }

        .contact-info-section {
          order: 2;
        }

        .contact-form-section {
          order: 1;
        }

        .contact-info-title,
        .contact-form-title {
          font-size: 1.75rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 2rem;
        }

        .contact-info-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .contact-info-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          transition: var(--transition);
        }

        .contact-info-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-medium);
        }

        .contact-info-icon {
          font-size: 2rem;
          width: 3rem;
          height: 3rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--orange-light);
          color: white;
          border-radius: 50%;
        }

        .contact-info-content {
          flex: 1;
        }

        .contact-info-name {
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 0.25rem;
        }

        .contact-info-details {
          color: var(--gray-medium);
          text-decoration: none;
          transition: var(--transition);
        }

        .contact-info-details:hover {
          color: var(--orange-light);
        }

        .social-media-section {
          margin-top: 2rem;
        }

        .social-media-title {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1rem;
        }

        .social-media-links {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .social-media-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: white;
          border: 1px solid var(--gray-light);
          border-radius: var(--border-radius);
          text-decoration: none;
          color: var(--gray-dark);
          transition: var(--transition);
        }

        .social-media-link:hover {
          background: var(--orange-light);
          color: white;
          border-color: var(--orange-light);
          transform: translateY(-2px);
        }

        .social-media-icon {
          font-size: 1.25rem;
        }

        .social-media-name {
          font-weight: 500;
        }

        .contact-form {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          padding: 2.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: var(--gray-dark);
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
          transition: var(--transition);
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: var(--orange-light);
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 120px;
        }

        .submit-message {
          padding: 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1.5rem;
          font-weight: 500;
        }

        .submit-message.success {
          background: #d1fae5;
          color: #065f46;
          border: 1px solid #a7f3d0;
        }

        .submit-message.error {
          background: #fee2e2;
          color: #991b1b;
          border: 1px solid #fecaca;
        }

        .submit-btn {
          width: 100%;
          padding: 1rem;
          font-size: 1.125rem;
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @media (min-width: 768px) {
          .contact-title {
            font-size: 3rem;
          }

          .form-row {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (min-width: 1024px) {
          .contact-title {
            font-size: 3.5rem;
          }

          .contact-content {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
          }

          .contact-info-section {
            order: 1;
          }

          .contact-form-section {
            order: 2;
          }

          .contact-info-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
