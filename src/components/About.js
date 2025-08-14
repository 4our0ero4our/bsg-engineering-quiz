"use client";

import { useEffect, useRef } from "react";

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".scroll-reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: "🎯",
      title: "Focused Learning",
      description: "Targeted approach to engineering subjects with personalized study plans and expert guidance."
    },
    {
      icon: "🏆",
      title: "Competitive Excellence",
      description: "Regular quiz competitions to test knowledge and build confidence in engineering concepts."
    },
    {
      icon: "👥",
      title: "Peer Support",
      description: "Collaborative learning environment where students help each other succeed together."
    },
    {
      icon: "📚",
      title: "Comprehensive Resources",
      description: "Access to extensive study materials, practice questions, and expert-led sessions."
    },
    {
      icon: "🚀",
      title: "Career Preparation",
      description: "Real-world applications and industry insights to prepare for engineering careers."
    },
    {
      icon: "💡",
      title: "Innovation Focus",
      description: "Encouraging creative problem-solving and innovative thinking in engineering challenges."
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="about-header scroll-reveal">
          <h2 className="about-title">
            About <span className="gradient-text">BSG Engineering</span>
          </h2>
          <p className="about-description">
            We are a student-driven organization dedicated to empowering engineering students 
            through comprehensive tutoring, interactive learning experiences, and competitive 
            quiz competitions that foster academic excellence.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="mission-vision-grid">
          <div className="scroll-reveal">
            <div className="mission-card">
              <div className="card-decoration"></div>
              <div className="card-content">
                <div className="card-icon">🎯</div>
                <h3 className="card-title">Our Mission</h3>
                <p className="card-text">
                  To provide exceptional educational support to engineering students, 
                  helping them master complex subjects through innovative teaching methods, 
                  peer collaboration, and hands-on learning experiences that prepare them 
                  for successful engineering careers.
                </p>
              </div>
            </div>
          </div>

          <div className="scroll-reveal" style={{ animationDelay: '0.2s' }}>
            <div className="vision-card">
              <div className="card-decoration"></div>
              <div className="card-content">
                <div className="card-icon">🌟</div>
                <h3 className="card-title">Our Vision</h3>
                <p className="card-text">
                  To become the leading student tutoring organization that transforms 
                  engineering education through collaborative learning, competitive 
                  excellence, and innovative teaching approaches that inspire the next 
                  generation of engineering leaders.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="scroll-reveal feature-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .about-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .about-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1.5rem;
        }

        .about-description {
          font-size: 1.25rem;
          color: var(--gray-medium);
          max-width: 48rem;
          margin: 0 auto;
          line-height: 1.7;
        }

        .mission-vision-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          margin-bottom: 5rem;
        }

        .mission-card,
        .vision-card {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          padding: 2.5rem;
          position: relative;
          overflow: hidden;
          transition: var(--transition);
        }

        .mission-card:hover,
        .vision-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-medium);
        }

        .card-decoration {
          position: absolute;
          top: 0;
          right: 0;
          width: 8rem;
          height: 8rem;
          border-radius: 50%;
          transform: translate(4rem, -4rem);
          transition: var(--transition);
        }

        .mission-card .card-decoration {
          background: linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(234, 88, 12, 0.1) 100%);
        }

        .vision-card .card-decoration {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(30, 64, 175, 0.1) 100%);
        }

        .mission-card:hover .card-decoration,
        .vision-card:hover .card-decoration {
          transform: translate(4rem, -4rem) scale(1.1);
        }

        .card-content {
          position: relative;
          z-index: 10;
        }

        .card-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1rem;
        }

        .card-text {
          color: var(--gray-medium);
          line-height: 1.7;
        }

        .features-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        .feature-item {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          padding: 2rem;
          text-align: center;
          transition: var(--transition);
        }

        .feature-item:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-medium);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .feature-title {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 0.75rem;
        }

        .feature-description {
          color: var(--gray-medium);
          line-height: 1.6;
        }

        @media (min-width: 768px) {
          .about-title {
            font-size: 3rem;
          }

          .mission-vision-grid {
            grid-template-columns: 1fr 1fr;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .about-title {
            font-size: 3.5rem;
          }

          .features-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
