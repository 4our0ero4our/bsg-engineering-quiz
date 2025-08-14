"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import BSGNavLogo from "../../public/assets/Nav_Logo.jpg";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`nav-modern fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-2" : "py-3"
      }`}
      style={{
        background: isScrolled
          ? "rgba(255, 255, 255, 0.95)"
          : "rgba(255, 255, 255, 0.9)",
        boxShadow: isScrolled ? "0 2px 20px rgba(0, 0, 0, 0.08)" : "none",
      }}
    >
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link href="/" className="logo-link">
            <Image src={BSGNavLogo} alt="BSG Logo" width={250} height={70} />

            {/* <div className="logo-text-container">
              <h1 className="logo-title">BSG Engineering</h1>
              <p className="logo-subtitle">Student Tutoring Organization</p>
            </div> */}
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <Link href="#about" className="nav-link">
              About
              <span className="nav-underline"></span>
            </Link>
            <Link href="#events" className="nav-link">
              Events
              <span className="nav-underline"></span>
            </Link>
            <Link href="#reviews" className="nav-link">
              Reviews
              <span className="nav-underline"></span>
            </Link>
            <Link href="#contact" className="nav-link">
              Contact
              <span className="nav-underline"></span>
            </Link>
            <Link href="/admin" className="btn-primary admin-btn">
              Admin Login
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="hamburger">
              <span
                className={`hamburger-line ${
                  isMobileMenuOpen ? "rotate-45 translate-y-1" : ""
                }`}
              ></span>
              <span
                className={`hamburger-line ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`hamburger-line ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-1" : ""
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            <nav className="mobile-nav">
              <Link
                href="#about"
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="#events"
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Events
              </Link>
              <Link
                href="#reviews"
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Reviews
              </Link>
              <Link
                href="#contact"
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/admin"
                className="btn-primary mobile-admin-btn"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Admin Login
              </Link>
            </nav>
          </div>
        )}
      </div>

      <style jsx>{`
        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          transition: var(--transition);
        }

        .logo-link:hover .logo-title {
          color: var(--orange-light);
        }

        .logo-container {
          position: relative;
        }

        .logo-icon {
          width: 2.5rem;
          height: 2.5rem;
          background: linear-gradient(
            135deg,
            var(--orange-light) 0%,
            var(--orange-dark) 100%
          );
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: scale(1);
          transition: var(--transition);
        }

        .logo-link:hover .logo-icon {
          transform: scale(1.1);
        }

        .logo-text {
          color: white;
          font-weight: bold;
          font-size: 1.125rem;
        }

        .logo-glow {
          position: absolute;
          inset: -0.25rem;
          background: linear-gradient(
            135deg,
            var(--orange-light) 0%,
            var(--orange-dark) 100%
          );
          border-radius: 0.5rem;
          blur: 8px;
          opacity: 0.2;
          transition: var(--transition);
        }

        .logo-link:hover .logo-glow {
          opacity: 0.5;
        }

        .logo-title {
          font-size: 1.125rem;
          font-weight: bold;
          color: var(--gray-dark);
          transition: var(--transition);
        }

        .logo-subtitle {
          font-size: 0.75rem;
          color: var(--gray-medium);
        }

        .desktop-nav {
          display: none;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-link {
          color: var(--gray-dark);
          font-weight: 500;
          font-size: 0.875rem;
          transition: var(--transition);
          position: relative;
        }

        .nav-link:hover {
          color: var(--orange-light);
        }

        .nav-underline {
          position: absolute;
          bottom: -0.25rem;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--orange-light);
          transition: var(--transition);
        }

        .nav-link:hover .nav-underline {
          width: 100%;
        }

        .admin-btn {
          font-size: 0.875rem;
          padding: 0.5rem 1.25rem;
        }

        .mobile-menu-btn {
          display: block;
          padding: 0.5rem;
          border-radius: 0.5rem;
          transition: var(--transition);
          background: none;
          border: none;
          cursor: pointer;
        }

        .mobile-menu-btn:hover {
          background: var(--gray-light);
        }

        .hamburger {
          width: 1.5rem;
          height: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .hamburger-line {
          display: block;
          width: 1.25rem;
          height: 2px;
          background: var(--gray-dark);
          margin-top: 0.25rem;
          transition: var(--transition);
        }

        .hamburger-line:first-child {
          margin-top: 0;
        }

        .mobile-menu {
          display: block;
          margin-top: 1rem;
          padding-bottom: 1rem;
          border-top: 1px solid var(--gray-light);
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding-top: 1rem;
        }

        .mobile-nav-link {
          color: var(--gray-dark);
          font-weight: 500;
          font-size: 0.875rem;
          transition: var(--transition);
        }

        .mobile-nav-link:hover {
          color: var(--orange-light);
        }

        .mobile-admin-btn {
          font-size: 0.875rem;
          padding: 0.5rem 1.25rem;
          width: fit-content;
        }

        @media (min-width: 768px) {
          .desktop-nav {
            display: flex;
          }

          .mobile-menu-btn {
            display: none;
          }

          .mobile-menu {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
