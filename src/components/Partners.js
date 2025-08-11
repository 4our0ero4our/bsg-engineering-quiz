"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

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
      <section className="section">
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
      className="section"
      style={{ background: "var(--primary-blue)", color: "white" }}
    >
      <div className="container">
        <h2 className="section-title" style={{ color: "white" }}>
          Our Partners
        </h2>
        <p
          className="section-subtitle"
          style={{ color: "rgba(255, 255, 255, 0.8)" }}
        >
          Proudly supported by leading organizations in education and technology
        </p>

        <div className="carousel">
          <div className="carousel-track">
            {partners.concat(partners).map((partner, index) => (
              <div key={`${partner.id}-${index}`} className="carousel-item">
                <div
                  style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "80px",
                    minWidth: "160px",
                  }}
                >
                  <Image
                    src={partner.logo_url}
                    alt={partner.name}
                    width={120}
                    height={60}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
