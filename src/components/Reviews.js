"use client";

import { useState, useEffect } from "react";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch("/api/reviews");
      const data = await response.json();
      if (data.success) {
        setReviews(data.reviews);
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  if (loading) {
    return (
      <section id="reviews" className="section">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reviews" className="section" style={{ background: "#f8f9fa" }}>
      <div className="container">
        <h2 className="section-title">Student Reviews</h2>
        <p className="section-subtitle">
          See what our students say about their experience with BSG tutoring
          services
        </p>

        <div className="grid grid-3">
          {reviews.map((review) => (
            <div key={review.id} className="card">
              <div style={{ marginBottom: "16px" }}>
                <div
                  style={{
                    color: "var(--primary-orange)",
                    fontSize: "1.2rem",
                    marginBottom: "8px",
                  }}
                >
                  {renderStars(review.rating)}
                </div>
                <h4 style={{ color: "var(--primary-blue)" }}>
                  {review.reviewer_name}
                </h4>
              </div>
              <p
                style={{
                  color: "#666",
                  lineHeight: "1.6",
                  fontStyle: "italic",
                }}
              >
                "{review.review_text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
