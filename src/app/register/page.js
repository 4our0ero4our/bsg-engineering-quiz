"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const eventId = searchParams.get("eventId");

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    if (eventId) {
      fetchEvent();
    } else {
      setLoading(false);
    }
  }, [eventId]);

  const fetchEvent = async () => {
    try {
      const response = await fetch("/api/events");
      const data = await response.json();
      if (data.success) {
        const foundEvent = data.events.find((e) => e.id === parseInt(eventId));
        setEvent(foundEvent);
      }
    } catch (error) {
      console.error("Error fetching event:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!eventId) return;

    setSubmitting(true);

    try {
      const response = await fetch(`/api/events/${eventId}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        setFormData({ name: "", email: "", department: "" });
      } else {
        alert(data.error || "Registration failed");
      }
    } catch (error) {
      console.error("Error registering:", error);
      alert("Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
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
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="spinner"></div>
      </div>
    );
  }

  if (!eventId || !event) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <h1 style={{ color: "var(--primary-blue)", marginBottom: "16px" }}>
            Event Not Found
          </h1>
          <p style={{ marginBottom: "24px" }}>
            The event you're trying to register for doesn't exist.
          </p>
          <Link href="/" className="btn-primary">
            Go Back Home
          </Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className="container"
          style={{ textAlign: "center", maxWidth: "600px" }}
        >
          <div className="card">
            <div
              style={{
                color: "var(--primary-orange)",
                fontSize: "3rem",
                marginBottom: "16px",
              }}
            >
              ✓
            </div>
            <h1 style={{ color: "var(--primary-blue)", marginBottom: "16px" }}>
              Registration Successful!
            </h1>
            <p style={{ marginBottom: "24px", lineHeight: "1.6" }}>
              You have successfully registered for{" "}
              <strong>{event.title}</strong>. We'll send you more details via
              email as the event date approaches.
            </p>
            <div
              style={{
                display: "flex",
                gap: "16px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Link href="/" className="btn-primary">
                Go Home
              </Link>
              <button
                onClick={() => setSuccess(false)}
                className="btn-secondary"
              >
                Register Another
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ minHeight: "100vh", padding: "40px 0", background: "#f8f9fa" }}
    >
      <div className="container" style={{ maxWidth: "800px" }}>
        <div style={{ marginBottom: "32px", textAlign: "center" }}>
          <Link
            href="/"
            style={{
              color: "var(--primary-blue)",
              display: "inline-block",
              marginBottom: "16px",
            }}
          >
            ← Back to Home
          </Link>
          <h1 style={{ color: "var(--primary-blue)", marginBottom: "8px" }}>
            Event Registration
          </h1>
        </div>

        <div className="grid grid-2" style={{ gap: "32px" }}>
          {/* Event Details */}
          <div className="card">
            <h2 style={{ color: "var(--primary-blue)", marginBottom: "16px" }}>
              Event Details
            </h2>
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
            <h3 style={{ color: "var(--primary-blue)", marginBottom: "12px" }}>
              {event.title}
            </h3>
            <p style={{ color: "#666", lineHeight: "1.6" }}>
              {event.description}
            </p>
          </div>

          {/* Registration Form */}
          <div className="card">
            <h2 style={{ color: "var(--primary-blue)", marginBottom: "20px" }}>
              Registration Form
            </h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                  }}
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    fontSize: "1rem",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                  }}
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    fontSize: "1rem",
                  }}
                />
              </div>

              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                  }}
                >
                  Department *
                </label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    fontSize: "1rem",
                  }}
                >
                  <option value="">Select your department</option>
                  <option value="Computer Engineering">
                    Computer Engineering
                  </option>
                  <option value="Electrical Engineering">
                    Electrical Engineering
                  </option>
                  <option value="Mechanical Engineering">
                    Mechanical Engineering
                  </option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Chemical Engineering">
                    Chemical Engineering
                  </option>
                  <option value="Industrial Engineering">
                    Industrial Engineering
                  </option>
                  <option value="Aerospace Engineering">
                    Aerospace Engineering
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary"
                style={{ width: "100%" }}
              >
                {submitting ? "Registering..." : "Register for Event"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
