"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Hero() {
  const [currentText, setCurrentText] = useState(0);
  const texts = [
    "Mathematics",
    "Chemistry",
    "Applied Mechanics",
    "Fluid Mechanics",
    "Thermodynamics",
    "Applied Electricity",
    "Programming",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <section className="hero-gradient">
      {/* Subtle Background Elements */}
      <div className="hero-background">
        <div className="floating-element element-1"></div>
        <div className="floating-element element-2"></div>
        <div className="floating-element element-3"></div>
        <div className="floating-element element-4"></div>

        {/* Subtle Geometric Shapes */}
        <div className="geometric-shape shape-1"></div>
        <div className="geometric-shape shape-2"></div>
      </div>

      <div className="container">
        <div className="hero-content">
          {/* Main Heading */}
          <h1 className="hero-title animate-fade-in-up">
            Empowering Engineering
            <br />
            <span className="gradient-text">Excellence</span>
          </h1>

          {/* Animated Subtitle */}
          <div
            className="hero-subtitle animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <span>Mastering </span>
            <span className="rotating-text">{texts[currentText]}</span>
            <span> with Expert Guidance</span>
          </div>

          {/* Description */}
          <p
            className="hero-description animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            Join BSG Engineering&apos;s premier student tutoring organization.
            We help engineering students excel in their academic journey through
            comprehensive support, interactive learning, and competitive quiz
            competitions.
          </p>

          {/* CTA Buttons */}
          <div
            className="hero-buttons animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            <Link href="#events" className="btn-primary hero-btn-primary">
              Explore Events
            </Link>
            <Link href="#about" className="btn-secondary hero-btn-secondary">
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div
            className="hero-stats animate-fade-in-up"
            style={{ animationDelay: "0.8s" }}
          >
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Students Helped</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">7</div>
              <div className="stat-label">Engineering Courses</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">95%</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator animate-bounce">
        <div className="scroll-indicator-inner">
          <div className="scroll-dot"></div>
        </div>
      </div>

      {/* Wave Effect */}
      <div className="wave-container">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="wave-svg"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".15"
            fill="white"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".3"
            fill="white"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="white"
          ></path>
        </svg>
      </div>

      <style jsx>{`
        .hero-gradient {
          background: linear-gradient(
            135deg,
            var(--blue-dark) 0%,
            var(--blue-light) 50%,
            var(--orange-light) 100%
          );
          position: relative;
          overflow: hidden;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 4rem;
        }

        .hero-background {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .floating-element {
          position: absolute;
          border-radius: 50%;
          animation: float 3s ease-in-out infinite;
        }

        .element-1 {
          top: 8rem;
          left: 4rem;
          width: 4rem;
          height: 4rem;
          background: rgba(255, 255, 255, 0.05);
        }

        .element-2 {
          top: 12rem;
          right: 6rem;
          width: 3rem;
          height: 3rem;
          background: rgba(249, 115, 22, 0.1);
          animation-delay: 1s;
        }

        .element-3 {
          bottom: 12rem;
          left: 6rem;
          width: 5rem;
          height: 5rem;
          background: rgba(59, 130, 246, 0.1);
          animation-delay: 2s;
        }

        .element-4 {
          bottom: 8rem;
          right: 4rem;
          width: 2.5rem;
          height: 2.5rem;
          background: rgba(255, 255, 255, 0.05);
          animation-delay: 3s;
        }

        .geometric-shape {
          position: absolute;
          border: 1px solid rgba(255, 255, 255, 0.1);
          animation: pulse 2s ease-in-out infinite;
        }

        .shape-1 {
          top: 33.333%;
          left: 25%;
          width: 6rem;
          height: 6rem;
          border-radius: 0.5rem;
          transform: rotate(45deg);
        }

        .shape-2 {
          bottom: 33.333%;
          right: 25%;
          width: 4rem;
          height: 4rem;
          border-radius: 50%;
          border-color: rgba(249, 115, 22, 0.15);
          animation-delay: 1s;
        }

        .hero-content {
          text-align: center;
          max-width: 80rem;
          margin: 0 auto;
          position: relative;
          z-index: 10;
        }

        .hero-title {
          font-size: 2.25rem;
          font-weight: bold;
          color: white;
          margin-bottom: 2rem;
          line-height: 1.2;
        }

        .hero-subtitle {
          font-size: 1.125rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 2.5rem;
        }

        .rotating-text {
          display: inline-block;
          min-width: 11.25rem;
          color: #fcd34d;
          font-weight: 600;
          transition: all 0.5s ease;
        }

        .hero-description {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 3rem;
          max-width: 48rem;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.7;
        }

        .hero-buttons {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          justify-content: center;
          align-items: center;
          margin-bottom: 4rem;
        }

        .hero-btn-primary {
          font-size: 1.125rem;
          padding: 1rem 2.5rem;
          transform: scale(1);
          transition: var(--transition);
          box-shadow: var(--shadow-medium);
        }

        .hero-btn-primary:hover {
          transform: scale(1.05);
        }

        .hero-btn-secondary {
          font-size: 1.125rem;
          padding: 1rem 2.5rem;
          border-color: white;
          color: white;
          transform: scale(1);
          transition: var(--transition);
        }

        .hero-btn-secondary:hover {
          background: white;
          color: var(--gray-dark);
          transform: scale(1.05);
        }

        .hero-stats {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          max-width: 48rem;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          border-radius: 1rem;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 1.875rem;
          font-weight: bold;
          color: var(--primary-orange);
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: var(--primary-orange);
          font-size: 0.875rem;
          font-weight: 500;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
        }

        .scroll-indicator-inner {
          width: 1.5rem;
          height: 2.5rem;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 9999px;
          display: flex;
          justify-content: center;
        }

        .scroll-dot {
          width: 0.25rem;
          height: 0.75rem;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 9999px;
          margin-top: 0.5rem;
          animation: pulse 2s ease-in-out infinite;
        }

        .wave-container {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
        }

        .wave-svg {
          width: 100%;
          height: 5rem;
        }

        @media (min-width: 768px) {
          .hero-title {
            font-size: 3.75rem;
          }

          .hero-subtitle {
            font-size: 1.25rem;
          }

          .hero-description {
            font-size: 1.125rem;
          }

          .hero-buttons {
            flex-direction: row;
          }

          .hero-stats {
            grid-template-columns: repeat(3, 1fr);
          }

          .stat-number {
            font-size: 2.25rem;
          }

          .wave-svg {
            height: 7rem;
          }
        }

        @media (min-width: 1024px) {
          .hero-title {
            font-size: 4.5rem;
          }

          .hero-subtitle {
            font-size: 1.5rem;
          }

          .hero-description {
            font-size: 1.25rem;
          }

          .stat-number {
            font-size: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
}
