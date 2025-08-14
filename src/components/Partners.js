"use client";

import { useState, useEffect } from "react";

export default function Partners() {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    try {
      const response = await fetch("/api/partners");
      const data = await response.json();
      if (data.success) {
        setPartners(data.partners);
      }
    } catch (error) {
      console.error("Error fetching partners:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="partners" className="section">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="partners" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="partners-header">
          <h2 className="partners-title">
            Our <span className="gradient-text">Partners</span>
          </h2>
          <p className="partners-description">
            We&apos;re proud to collaborate with leading organizations and
            institutions that share our vision for engineering education
            excellence.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="partners-grid">
          {partners.map((partner, index) => (
            <div
              key={partner.id}
              className="scroll-reveal partner-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <a
                href={partner.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="partner-link"
              >
                <div className="partner-logo">
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="partner-image"
                  />
                </div>
                <div className="partner-info">
                  <h3 className="partner-name">{partner.name}</h3>
                  <div className="partner-visit">Visit Website →</div>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="partners-cta">
          <div className="cta-card">
            <h3 className="cta-title">Become a Partner</h3>
            <p className="cta-description">
              Interested in supporting engineering education? Let&apos;s discuss
              partnership opportunities that can benefit both our organizations.
            </p>
            <a href="#contact" className="btn-primary">
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .partners-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .partners-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1.5rem;
        }

        .partners-description {
          font-size: 1.25rem;
          color: var(--gray-medium);
          max-width: 48rem;
          margin: 0 auto;
          line-height: 1.7;
        }

        .partners-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .partner-card {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          overflow: hidden;
          transition: var(--transition);
        }

        .partner-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-medium);
        }

        .partner-link {
          display: block;
          text-decoration: none;
          color: inherit;
          padding: 2rem;
          text-align: center;
        }

        .partner-logo {
          margin-bottom: 1.5rem;
          height: 4rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .partner-image {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          transition: var(--transition);
        }

        .partner-card:hover .partner-image {
          transform: scale(1.05);
        }

        .partner-info {
          text-align: center;
        }

        .partner-name {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 0.5rem;
        }

        .partner-visit {
          color: var(--orange-light);
          font-weight: 500;
          font-size: 0.875rem;
          transition: var(--transition);
        }

        .partner-card:hover .partner-visit {
          color: var(--orange-dark);
        }

        .partners-cta {
          text-align: center;
        }

        .cta-card {
          background: linear-gradient(
            135deg,
            rgba(249, 115, 22, 0.1) 0%,
            rgba(59, 130, 246, 0.1) 100%
          );
          border: 2px solid rgba(249, 115, 22, 0.2);
          border-radius: var(--border-radius);
          padding: 3rem 2rem;
          max-width: 32rem;
          margin: 0 auto;
        }

        .cta-title {
          font-size: 1.75rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1rem;
        }

        .cta-description {
          color: var(--gray-medium);
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        @media (min-width: 768px) {
          .partners-title {
            font-size: 3rem;
          }

          .partners-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .partners-title {
            font-size: 3.5rem;
          }

          .partners-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
