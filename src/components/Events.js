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
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
        <h2 className="section-title">Upcoming Events</h2>
        <p className="section-subtitle">
          Join our educational events and competitions designed to enhance your
          engineering skills
        </p>

        <div className="grid grid-2">
          {events.map((event) => (
            <div key={event.id} className="card">
              <div style={{ marginBottom: "16px" }}>
                <span
                  style={{
                    background: "var(--primary-orange)",
                    color: "white",
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "0.9rem",
                    fontWeight: "600",
                  }}
                >
                  {formatDate(event.event_date)}
                </span>
              </div>
              <h3
                style={{
                  color: "var(--primary-blue)",
                  marginBottom: "12px",
                  fontSize: "1.4rem",
                }}
              >
                {event.title}
              </h3>
              <p
                style={{
                  color: "#666",
                  lineHeight: "1.6",
                  marginBottom: "20px",
                }}
              >
                {event.description}
              </p>
              <Link
                href={`/register?eventId=${event.id}`}
                className="btn-primary"
                style={{ width: "100%", textAlign: "center" }}
              >
                Register Now
              </Link>
            </div>
          ))}
        </div>

        {events.length === 0 && !loading && (
          <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
            <p>No upcoming events at the moment. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}
