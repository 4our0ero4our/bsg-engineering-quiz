"use client";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>BSG Tutoring</h3>
            <p>
              Empowering engineering students to achieve academic excellence
              through comprehensive tutoring and innovative learning
              experiences.
            </p>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#founders">Our Founders</a>
              </li>
              <li>
                <a href="#events">Events</a>
              </li>
              <li>
                <a href="#reviews">Reviews</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Subjects</h3>
            <ul>
              <li>Mathematics</li>
              <li>Chemistry</li>
              <li>Applied Mechanics</li>
              <li>Fluid Mechanics</li>
              <li>Thermodynamics</li>
              <li>Applied Electricity</li>
              <li>Programming</li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Connect</h3>
            <ul>
              <li>
                <a href="#">Facebook</a>
              </li>
              <li>
                <a href="#">Instagram</a>
              </li>
              <li>
                <a href="#">LinkedIn</a>
              </li>
              <li>
                <a href="#">Twitter</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2024 BSG Student Engineering Tutoring Organization. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
