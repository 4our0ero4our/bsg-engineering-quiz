"use client";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1 className="hero-title">BSG Student Engineering Tutoring</h1>
        <p className="hero-subtitle">
          Empowering engineering students to excel in Mathematics, Chemistry,
          Applied Mechanics, Fluid Mechanics, Thermodynamics, Applied
          Electricity, and Programming through comprehensive tutoring and
          interactive learning experiences.
        </p>
        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a href="#events" className="btn-primary">
            View Events
          </a>
          <a href="#about" className="btn-secondary">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
