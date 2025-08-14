"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    "Quick Links": [
      { name: "About Us", href: "#about" },
      { name: "Events", href: "#events" },
      { name: "Reviews", href: "#reviews" },
      { name: "Contact", href: "#contact" },
    ],
    Services: [
      { name: "Tutoring Programs", href: "#" },
      { name: "Quiz Competitions", href: "#" },
      { name: "Study Materials", href: "#" },
      { name: "Career Guidance", href: "#" },
    ],
    Resources: [
      { name: "Engineering Courses", href: "#" },
      { name: "Practice Questions", href: "#" },
      { name: "Study Guides", href: "#" },
      { name: "Success Stories", href: "#" },
    ],
    Support: [
      { name: "Help Center", href: "#" },
      { name: "Contact Support", href: "#" },
      { name: "FAQ", href: "#" },
      { name: "Feedback", href: "#" },
    ],
  };

  const socialLinks = [
    { name: "Facebook", icon: "📘", url: "#" },
    { name: "Twitter", icon: "🐦", url: "#" },
    { name: "LinkedIn", icon: "💼", url: "#" },
    { name: "Instagram", icon: "📷", url: "#" },
    { name: "YouTube", icon: "📺", url: "#" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="brand-logo">
              <div className="logo-icon">
                <span className="logo-text">BSG</span>
              </div>
            </div>
            <h3 className="brand-title">BSG Engineering</h3>
            <p className="brand-description">
              Empowering engineering students through comprehensive tutoring,
              interactive learning experiences, and competitive quiz
              competitions that foster academic excellence.
            </p>

            {/* Social Links */}
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.name}
                >
                  <span className="social-icon">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          <div className="footer-links">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="footer-link-group">
                <h4 className="link-group-title">{category}</h4>
                <ul className="link-list">
                  {links.map((link, index) => (
                    <li key={index}>
                      <Link href={link.href} className="footer-link">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h3 className="newsletter-title">Stay Updated</h3>
            <p className="newsletter-description">
              Subscribe to our newsletter for the latest events, study tips, and
              engineering insights.
            </p>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} BSG Engineering. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <Link href="#" className="bottom-link">
                Privacy Policy
              </Link>
              <Link href="#" className="bottom-link">
                Terms of Service
              </Link>
              <Link href="#" className="bottom-link">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--primary-blue);
          color: white;
          padding: 4rem 0 2rem;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-brand {
          text-align: center;
        }

        .brand-logo {
          margin-bottom: 1rem;
        }

        .logo-icon {
          width: 3rem;
          height: 3rem;
          background: var(--orange-light);
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
        }

        .logo-text {
          color: white;
          font-weight: bold;
          font-size: 1.125rem;
        }

        .brand-title {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }

        .brand-description {
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
          margin-bottom: 2rem;
          max-width: 24rem;
          margin-left: auto;
          margin-right: auto;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.5rem;
          height: 2.5rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          text-decoration: none;
          transition: var(--transition);
        }

        .social-link:hover {
          background: var(--orange-light);
          transform: translateY(-2px);
        }

        .social-icon {
          font-size: 1.125rem;
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .footer-link-group {
          text-align: center;
        }

        .link-group-title {
          font-size: 1.125rem;
          font-weight: bold;
          margin-bottom: 1rem;
          color: var(--orange-light);
        }

        .link-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .link-list li {
          margin-bottom: 0.5rem;
        }

        .footer-link {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: var(--transition);
          font-size: 0.875rem;
        }

        .footer-link:hover {
          color: var(--orange-light);
        }

        .newsletter-section {
          background: rgba(255, 255, 255, 0.1);
          border-radius: var(--border-radius);
          padding: 2rem;
          margin-bottom: 2rem;
          text-align: center;
        }

        .newsletter-title {
          font-size: 1.5rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
        }

        .newsletter-description {
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 1.5rem;
        }

        .newsletter-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 24rem;
          margin: 0 auto;
        }

        .newsletter-input {
          padding: 0.75rem 1rem;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 0.5rem;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          font-size: 1rem;
        }

        .newsletter-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .newsletter-input:focus {
          outline: none;
          border-color: var(--orange-light);
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
        }

        .newsletter-btn {
          background: var(--orange-light);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
        }

        .newsletter-btn:hover {
          background: var(--orange-dark);
          transform: translateY(-2px);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 2rem;
        }

        .footer-bottom-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          text-align: center;
        }

        .copyright {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.875rem;
        }

        .footer-bottom-links {
          display: flex;
          justify-content: center;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .bottom-link {
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          font-size: 0.875rem;
          transition: var(--transition);
        }

        .bottom-link:hover {
          color: var(--orange-light);
        }

        @media (min-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr 2fr;
            gap: 4rem;
          }

          .footer-brand {
            text-align: left;
          }

          .brand-description {
            margin-left: 0;
            margin-right: 0;
          }

          .social-links {
            justify-content: flex-start;
          }

          .footer-links {
            grid-template-columns: repeat(4, 1fr);
          }

          .footer-link-group {
            text-align: left;
          }

          .newsletter-form {
            flex-direction: row;
            max-width: none;
          }

          .newsletter-input {
            flex: 1;
          }

          .footer-bottom-content {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            text-align: left;
          }
        }
      `}</style>
    </footer>
  );
}
