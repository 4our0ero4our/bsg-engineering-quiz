"use client";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Ready to improve your engineering grades? Contact us for more
          information about our tutoring services
        </p>

        <div
          className="grid grid-2"
          style={{ maxWidth: "800px", margin: "0 auto" }}
        >
          <div className="card">
            <h3 style={{ color: "var(--primary-blue)", marginBottom: "20px" }}>
              Contact Information
            </h3>
            <div style={{ lineHeight: "2" }}>
              <p>
                <strong>Email:</strong> info@bsg-tutoring.edu
              </p>
              <p>
                <strong>Phone:</strong> +1 (555) 123-4567
              </p>
              <p>
                <strong>Office Hours:</strong> Mon-Fri, 9 AM - 6 PM
              </p>
              <p>
                <strong>Location:</strong> Engineering Building, Room 205
              </p>
            </div>
            <div style={{ marginTop: "24px" }}>
              <h4
                style={{ color: "var(--primary-orange)", marginBottom: "12px" }}
              >
                Follow Us
              </h4>
              <div style={{ display: "flex", gap: "16px" }}>
                <a href="#" style={{ color: "var(--primary-blue)" }}>
                  Facebook
                </a>
                <a href="#" style={{ color: "var(--primary-blue)" }}>
                  Instagram
                </a>
                <a href="#" style={{ color: "var(--primary-blue)" }}>
                  LinkedIn
                </a>
                <a href="#" style={{ color: "var(--primary-blue)" }}>
                  Twitter
                </a>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ color: "var(--primary-blue)", marginBottom: "20px" }}>
              Quick Message
            </h3>
            <form
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <input
                type="text"
                placeholder="Your Name"
                style={{
                  padding: "12px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  fontSize: "1rem",
                }}
              />
              <input
                type="email"
                placeholder="Your Email"
                style={{
                  padding: "12px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  fontSize: "1rem",
                }}
              />
              <textarea
                placeholder="Your Message"
                rows="4"
                style={{
                  padding: "12px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  resize: "vertical",
                }}
              ></textarea>
              <button type="submit" className="btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
