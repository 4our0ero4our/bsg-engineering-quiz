"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (data.success) {
        setAuthenticated(true);
        localStorage.setItem("admin_authenticated", "true");
      } else {
        alert(data.error || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    localStorage.removeItem("admin_authenticated");
    setCredentials({ username: "", password: "" });
  };

  const navigateToQuiz = () => {
    router.push("/quiz");
  };

  // Check if already authenticated on component mount
  useEffect(() => {
    const isAuthenticated = localStorage.getItem("admin_authenticated");
    if (isAuthenticated === "true") {
      setAuthenticated(true);
    }
  }, []);

  if (!authenticated) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--primary-blue)",
        }}
      >
        <div
          className="card"
          style={{ maxWidth: "400px", width: "100%", margin: "20px" }}
        >
          <h1
            style={{
              textAlign: "center",
              color: "var(--primary-blue)",
              marginBottom: "32px",
            }}
          >
            Admin Login
          </h1>

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                }}
              >
                Username
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) =>
                  setCredentials({ ...credentials, username: e.target.value })
                }
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  fontSize: "1rem",
                }}
              />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                }}
              >
                Password
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  fontSize: "1rem",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ width: "100%" }}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div
            style={{
              marginTop: "24px",
              padding: "16px",
              background: "#f8f9fa",
              borderRadius: "6px",
              fontSize: "0.9rem",
              color: "#666",
            }}
          >
            <strong>Demo Credentials:</strong>
            <br />
            Username: admin
            <br />
            Password: admin123
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa", padding: "20px" }}>
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "40px",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <button
              onClick={() => router.push("/")}
              className="btn-secondary"
              style={{ fontSize: "0.9rem", padding: "0.5rem 1rem" }}
            >
              ← Back to Home
            </button>
            <h1 style={{ color: "var(--primary-blue)" }}>Admin Dashboard</h1>
          </div>
          <button onClick={handleLogout} className="btn-secondary">
            Logout
          </button>
        </div>

        <div className="grid grid-2" style={{ gap: "32px" }}>
          <div className="card">
            <h2 style={{ color: "var(--primary-blue)", marginBottom: "20px" }}>
              Quiz Management
            </h2>
            <p style={{ marginBottom: "24px", color: "#666" }}>
              Start the quiz interface for projection and participant
              interaction.
            </p>
            <button
              onClick={navigateToQuiz}
              className="btn-primary"
              style={{ width: "100%" }}
            >
              Launch Quiz Interface
            </button>
          </div>

          <div className="card">
            <h2 style={{ color: "var(--primary-blue)", marginBottom: "20px" }}>
              Question Management
            </h2>
            <p style={{ marginBottom: "24px", color: "#666" }}>
              Add, edit, and manage quiz questions for all engineering courses.
            </p>
            <button
              onClick={() => router.push("/admin/questions")}
              className="btn-secondary"
              style={{ width: "100%" }}
            >
              Manage Questions
            </button>
          </div>
        </div>

        <div style={{ marginTop: "32px" }}>
          <div className="card">
            <h2 style={{ color: "var(--primary-blue)", marginBottom: "20px" }}>
              System Information
            </h2>
            <div className="grid grid-3">
              <div style={{ textAlign: "center", padding: "20px" }}>
                <div
                  style={{
                    color: "var(--primary-orange)",
                    fontSize: "2rem",
                    fontWeight: "700",
                    marginBottom: "8px",
                  }}
                >
                  7
                </div>
                <div style={{ color: "#666" }}>Engineering Courses</div>
              </div>
              <div style={{ textAlign: "center", padding: "20px" }}>
                <div
                  style={{
                    color: "var(--primary-orange)",
                    fontSize: "2rem",
                    fontWeight: "700",
                    marginBottom: "8px",
                  }}
                >
                  35
                </div>
                <div style={{ color: "#666" }}>Sample Questions</div>
              </div>
              <div style={{ textAlign: "center", padding: "20px" }}>
                <div
                  style={{
                    color: "var(--primary-orange)",
                    fontSize: "2rem",
                    fontWeight: "700",
                    marginBottom: "8px",
                  }}
                >
                  ✓
                </div>
                <div style={{ color: "#666" }}>Database Ready</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
