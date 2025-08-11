"use client";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About BSG</h2>
        <p className="section-subtitle">
          Building Success for Engineering Students Through Excellence in
          Education
        </p>

        <div className="grid grid-2" style={{ marginTop: "48px" }}>
          <div className="card">
            <h3
              style={{
                color: "var(--primary-blue)",
                marginBottom: "16px",
                fontSize: "1.5rem",
              }}
            >
              Our Mission
            </h3>
            <p style={{ lineHeight: "1.8", color: "#666" }}>
              To provide comprehensive academic support and mentorship to
              engineering students, helping them master complex subjects through
              innovative teaching methods, interactive learning experiences, and
              peer-to-peer knowledge sharing.
            </p>
          </div>

          <div className="card">
            <h3
              style={{
                color: "var(--primary-blue)",
                marginBottom: "16px",
                fontSize: "1.5rem",
              }}
            >
              Our Vision
            </h3>
            <p style={{ lineHeight: "1.8", color: "#666" }}>
              To become the leading student-driven educational organization that
              transforms how engineering concepts are taught and learned,
              creating a community where every student can achieve academic
              excellence and professional success.
            </p>
          </div>
        </div>

        <div
          className="card"
          style={{
            marginTop: "32px",
            textAlign: "center",
            background: "var(--primary-blue)",
            color: "white",
          }}
        >
          <h3
            style={{
              color: "var(--primary-orange)",
              marginBottom: "16px",
              fontSize: "1.5rem",
            }}
          >
            Subjects We Cover
          </h3>
          <div className="grid grid-4" style={{ marginTop: "24px" }}>
            <div>Mathematics</div>
            <div>Chemistry</div>
            <div>Applied Mechanics</div>
            <div>Fluid Mechanics</div>
            <div>Thermodynamics</div>
            <div>Applied Electricity</div>
            <div>Programming</div>
            <div>And More...</div>
          </div>
        </div>
      </div>
    </section>
  );
}
