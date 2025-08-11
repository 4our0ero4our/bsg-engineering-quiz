"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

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
      <section id="founders" className="section">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="founders"
      className="section"
      style={{ background: "#f8f9fa" }}
    >
      <div className="container">
        <h2 className="section-title">Our Founders</h2>
        <p className="section-subtitle">
          Meet the visionary students who started BSG to help their fellow
          engineering peers succeed
        </p>

        <div className="grid grid-3">
          {founders.map((founder) => (
            <div
              key={founder.id}
              className="card"
              style={{ textAlign: "center" }}
            >
              <div style={{ marginBottom: "20px" }}>
                <Image
                  src={founder.photo_url}
                  alt={founder.name}
                  width={120}
                  height={120}
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "4px solid var(--primary-orange)",
                  }}
                />
              </div>
              <h3 style={{ color: "var(--primary-blue)", marginBottom: "8px" }}>
                {founder.name}
              </h3>
              <p
                style={{
                  color: "var(--primary-orange)",
                  fontWeight: "600",
                  marginBottom: "12px",
                }}
              >
                {founder.role}
              </p>
              <p style={{ color: "#666", lineHeight: "1.6" }}>{founder.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
