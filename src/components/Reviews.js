"use client";

import { useState, useEffect } from "react";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    fetchReviews();
  }, []);

  useEffect(() => {
    if (reviews.length > 0) {
      const interval = setInterval(() => {
        setCurrentReview((prev) => (prev + 1) % reviews.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [reviews.length]);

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
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? "star filled" : "star"}>
        ★
      </span>
    ));
  };

  if (loading) {
    return (
      <section id="reviews" className="section section-alt">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="reviews" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="reviews-header">
          <h2 className="reviews-title">
            What Our <span className="gradient-text">Students Say</span>
          </h2>
          <p className="reviews-description">
            Hear from engineering students who have transformed their academic journey 
            through our comprehensive tutoring and competitive learning programs.
          </p>
        </div>

        {/* Featured Review Carousel */}
        {reviews.length > 0 && (
          <div className="featured-review">
            <div className="review-carousel">
              <div className="review-content">
                <div className="review-stars">
                  {renderStars(reviews[currentReview].rating)}
                </div>
                <blockquote className="review-text">
                  "{reviews[currentReview].review_text}"
                </blockquote>
                <div className="review-author">
                  <div className="author-avatar">
                    {reviews[currentReview].reviewer_name.charAt(0).toUpperCase()}
                  </div>
                  <div className="author-info">
                    <div className="author-name">{reviews[currentReview].reviewer_name}</div>
                    <div className="author-title">Engineering Student</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Carousel Indicators */}
            <div className="carousel-indicators">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentReview ? "active" : ""}`}
                  onClick={() => setCurrentReview(index)}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Reviews Grid */}
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div 
              key={review.id} 
              className="scroll-reveal review-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="review-card-header">
                <div className="review-stars">
                  {renderStars(review.rating)}
                </div>
                <div className="review-date">
                  {new Date(review.created_at).toLocaleDateString()}
                </div>
              </div>
              
              <blockquote className="review-card-text">
                "{review.review_text}"
              </blockquote>
              
              <div className="review-card-author">
                <div className="author-avatar">
                  {review.reviewer_name.charAt(0).toUpperCase()}
                </div>
                <div className="author-info">
                  <div className="author-name">{review.reviewer_name}</div>
                  <div className="author-title">Engineering Student</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="reviews-cta">
          <div className="cta-card">
            <h3 className="cta-title">Join Our Success Stories</h3>
            <p className="cta-description">
              Ready to transform your engineering education? Join our community and 
              become part of our growing success stories.
            </p>
            <div className="cta-buttons">
              <a href="#events" className="btn-primary">Join Events</a>
              <a href="#contact" className="btn-secondary">Get Started</a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .reviews-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .reviews-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1.5rem;
        }

        .reviews-description {
          font-size: 1.25rem;
          color: var(--gray-medium);
          max-width: 48rem;
          margin: 0 auto;
          line-height: 1.7;
        }

        .featured-review {
          margin-bottom: 4rem;
        }

        .review-carousel {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-medium);
          padding: 3rem;
          text-align: center;
          margin-bottom: 2rem;
        }

        .review-content {
          max-width: 48rem;
          margin: 0 auto;
        }

        .review-stars {
          margin-bottom: 1.5rem;
        }

        .star {
          font-size: 1.5rem;
          color: #d1d5db;
          margin: 0 0.125rem;
        }

        .star.filled {
          color: #fbbf24;
        }

        .review-text {
          font-size: 1.25rem;
          color: var(--gray-dark);
          line-height: 1.7;
          margin-bottom: 2rem;
          font-style: italic;
        }

        .review-author {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }

        .author-avatar {
          width: 3rem;
          height: 3rem;
          background: var(--orange-light);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 1.125rem;
        }

        .author-info {
          text-align: left;
        }

        .author-name {
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 0.25rem;
        }

        .author-title {
          color: var(--gray-medium);
          font-size: 0.875rem;
        }

        .carousel-indicators {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
        }

        .indicator {
          width: 0.75rem;
          height: 0.75rem;
          border-radius: 50%;
          border: none;
          background: var(--gray-light);
          cursor: pointer;
          transition: var(--transition);
        }

        .indicator.active {
          background: var(--orange-light);
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .review-card {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          padding: 2rem;
          transition: var(--transition);
        }

        .review-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-medium);
        }

        .review-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .review-date {
          color: var(--gray-medium);
          font-size: 0.875rem;
        }

        .review-card-text {
          color: var(--gray-dark);
          line-height: 1.6;
          margin-bottom: 1.5rem;
          font-style: italic;
        }

        .review-card-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .reviews-cta {
          text-align: center;
        }

        .cta-card {
          background: linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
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
          .reviews-title {
            font-size: 3rem;
          }

          .reviews-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .cta-buttons {
            flex-direction: row;
          }
        }

        @media (min-width: 1024px) {
          .reviews-title {
            font-size: 3.5rem;
          }

          .reviews-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
