"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch("/api/events");
      const data = await response.json();
      if (data.success) {
        setEvents(data.events);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getTimeUntilEvent = (dateString) => {
    const eventDate = new Date(dateString);
    const now = new Date();
    const diff = eventDate - now;

    if (diff <= 0) return "Event has passed";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days} days, ${hours} hours`;
    if (hours > 0) return `${hours} hours, ${minutes} minutes`;
    return `${minutes} minutes`;
  };

  const getEventStatus = (dateString) => {
    const eventDate = new Date(dateString);
    const now = new Date();
    const diff = eventDate - now;

    if (diff <= 0) return "past";
    if (diff <= 7 * 24 * 60 * 60 * 1000) return "upcoming"; // Within a week
    return "future";
  };

  if (loading) {
    return (
      <section id="events" className="section">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="events" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="events-header">
          <h2 className="events-title">
            Upcoming <span className="gradient-text">Events</span>
          </h2>
          <p className="events-description">
            Join our exciting events and competitions designed to challenge your
            engineering knowledge and connect with fellow students in a
            collaborative learning environment.
          </p>
        </div>

        {/* Events Grid */}
        <div className="events-grid">
          {events.map((event, index) => {
            const status = getEventStatus(event.date);
            const timeUntil = getTimeUntilEvent(event.date);

            return (
              <div
                key={event.id}
                className="scroll-reveal event-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`event-status-badge ${status}`}>
                  {status === "upcoming"
                    ? "Upcoming"
                    : status === "future"
                    ? "Future"
                    : "Past"}
                </div>

                <div className="event-content">
                  <h3 className="event-title">{event.title}</h3>
                  <p className="event-description">{event.description}</p>

                  <div className="event-details">
                    <div className="event-date">
                      <span className="event-icon">📅</span>
                      {formatDate(event.date)}
                    </div>
                    <div className="event-countdown">
                      <span className="event-icon">⏰</span>
                      {timeUntil}
                    </div>
                  </div>

                  <Link
                    href={`/register?eventId=${event.id}`}
                    className="event-register-btn"
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="events-cta">
          <div className="cta-card">
            <h3 className="cta-title">Stay Updated</h3>
            <p className="cta-description">
              Don't miss out on our latest events and opportunities. Follow us
              for updates and be the first to know about new competitions and
              workshops.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="btn-primary">
                Contact Us
              </a>
              <a href="#about" className="btn-secondary">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .events-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .events-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1.5rem;
        }

        .events-description {
          font-size: 1.25rem;
          color: var(--gray-medium);
          max-width: 48rem;
          margin: 0 auto;
          line-height: 1.7;
        }

        .events-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .event-card {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          padding: 2rem;
          position: relative;
          transition: var(--transition);
          overflow: hidden;
        }

        .event-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-medium);
        }

        .event-status-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .event-status-badge.upcoming {
          background: var(--orange-light);
          color: white;
        }

        .event-status-badge.future {
          background: var(--blue-light);
          color: white;
        }

        .event-status-badge.past {
          background: var(--gray-medium);
          color: white;
        }

        .event-content {
          margin-top: 1rem;
        }

        .event-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1rem;
        }

        .event-description {
          color: var(--gray-medium);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .event-details {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .event-date,
        .event-countdown {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--gray-dark);
          font-weight: 500;
        }

        .event-icon {
          font-size: 1.125rem;
        }

        .event-register-btn {
          display: inline-block;
          background: var(--orange-light);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: var(--border-radius);
          text-decoration: none;
          font-weight: 600;
          transition: var(--transition);
        }

        .event-register-btn:hover {
          background: var(--orange-dark);
          transform: translateY(-2px);
        }

        .events-cta {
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

        .cta-buttons {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          justify-content: center;
        }

        @media (min-width: 768px) {
          .events-title {
            font-size: 3rem;
          }

          .events-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .cta-buttons {
            flex-direction: row;
          }
        }

        @media (min-width: 1024px) {
          .events-title {
            font-size: 3.5rem;
          }

          .events-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
