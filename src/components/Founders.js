"use client";

import { useState, useEffect } from "react";

export default function Founders() {
  const [founders, setFounders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFounders();
  }, []);

  const fetchFounders = async () => {
    try {
      const response = await fetch("/api/founders");
      const data = await response.json();
      if (data.success) {
        setFounders(data.founders);
      }
    } catch (error) {
      console.error("Error fetching founders:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="founders" className="section section-alt">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="founders" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="founders-header">
          <h2 className="founders-title">
            Meet Our <span className="gradient-text">Founders</span>
          </h2>
          <p className="founders-description">
            The passionate engineering students who started this journey to help
            fellow students excel in their academic pursuits.
          </p>
        </div>

        {/* Founders Grid */}
        <div className="founders-grid">
          {founders.map((founder, index) => (
            <div
              key={founder.id}
              className="scroll-reveal founder-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="founder-photo">
                <img
                  src={founder.photo_url}
                  alt={founder.name}
                  className="founder-image"
                />
                <div className="founder-overlay">
                  <div className="founder-social">
                    <a href="#" className="social-link">
                      📘
                    </a>
                    <a href="#" className="social-link">
                      💼
                    </a>
                    <a href="#" className="social-link">
                      📧
                    </a>
                  </div>
                </div>
              </div>

              <div className="founder-content">
                <h3 className="founder-name">{founder.name}</h3>
                <div className="founder-role">{founder.role}</div>
                <p className="founder-bio">{founder.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .founders-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .founders-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1.5rem;
        }

        .founders-description {
          font-size: 1.25rem;
          color: var(--gray-medium);
          max-width: 48rem;
          margin: 0 auto;
          line-height: 1.7;
        }

        .founders-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        .founder-card {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          overflow: hidden;
          transition: var(--transition);
        }

        .founder-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-medium);
        }

        .founder-photo {
          position: relative;
          height: 16rem;
          overflow: hidden;
        }

        .founder-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: var(--transition);
        }

        .founder-card:hover .founder-image {
          transform: scale(1.05);
        }

        .founder-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition);
        }

        .founder-card:hover .founder-overlay {
          opacity: 1;
        }

        .founder-social {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.5rem;
          height: 2.5rem;
          background: var(--orange-light);
          color: white;
          border-radius: 50%;
          text-decoration: none;
          font-size: 1.125rem;
          transition: var(--transition);
        }

        .social-link:hover {
          background: var(--orange-dark);
          transform: scale(1.1);
        }

        .founder-content {
          padding: 2rem;
          text-align: center;
        }

        .founder-name {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 0.5rem;
        }

        .founder-role {
          color: var(--orange-light);
          font-weight: 600;
          margin-bottom: 1rem;
        }

        .founder-bio {
          color: var(--gray-medium);
          line-height: 1.6;
        }

        @media (min-width: 768px) {
          .founders-title {
            font-size: 3rem;
          }

          .founders-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .founders-title {
            font-size: 3.5rem;
          }

          .founders-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
