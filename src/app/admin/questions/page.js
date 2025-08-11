"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function QuestionsPage() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [formData, setFormData] = useState({
    course: "",
    question_text: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_answer: "",
    category: "theory",
  });
  const [submitting, setSubmitting] = useState(false);

  const courses = [
    "Mathematics",
    "Chemistry",
    "Applied Mechanics",
    "Fluid Mechanics",
    "Thermodynamics",
    "Applied Electricity",
    "Programming",
  ];

  useEffect(() => {
    fetchQuestions();
  }, [selectedCourse]);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const url = selectedCourse
        ? `/api/questions?course=${encodeURIComponent(selectedCourse)}`
        : "/api/questions";
      const response = await fetch(url);
      const data = await response.json();
      if (data.success) {
        setQuestions(data.questions);
      }
    } catch (error) {
      console.error("Error fetching questions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Question added successfully!");
        setFormData({
          course: "",
          question_text: "",
          option_a: "",
          option_b: "",
          option_c: "",
          option_d: "",
          correct_answer: "",
          category: "theory",
        });
        setShowForm(false);
        fetchQuestions();
      } else {
        alert(data.error || "Failed to add question");
      }
    } catch (error) {
      console.error("Error adding question:", error);
      alert("Failed to add question. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const getQuestionStats = () => {
    const stats = {};
    courses.forEach((course) => {
      stats[course] = questions.filter((q) => q.course === course).length;
    });
    return stats;
  };

  const stats = getQuestionStats();

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa", padding: "20px" }}>
      <div className="container">
        {/* Header */}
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
          <div>
            <Link
              href="/admin"
              style={{
                color: "var(--primary-blue)",
                textDecoration: "none",
                marginBottom: "8px",
                display: "inline-block",
              }}
            >
              ← Back to Admin Dashboard
            </Link>
            <h1 style={{ color: "var(--primary-blue)", margin: 0 }}>
              Question Management
            </h1>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary"
          >
            {showForm ? "Cancel" : "Add New Question"}
          </button>
        </div>

        {/* Add Question Form */}
        {showForm && (
          <div className="card" style={{ marginBottom: "32px" }}>
            <h2 style={{ color: "var(--primary-blue)", marginBottom: "20px" }}>
              Add New Question
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-2" style={{ gap: "20px" }}>
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                    }}
                  >
                    Course *
                  </label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      fontSize: "1rem",
                    }}
                  >
                    <option value="">Select Course</option>
                    {courses.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                    }}
                  >
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      fontSize: "1rem",
                    }}
                  >
                    <option value="theory">Theory</option>
                    <option value="calculation">Calculation</option>
                  </select>
                </div>
              </div>

              <div style={{ marginTop: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                  }}
                >
                  Question Text *
                </label>
                <textarea
                  name="question_text"
                  value={formData.question_text}
                  onChange={handleInputChange}
                  required
                  rows="3"
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    fontSize: "1rem",
                    resize: "vertical",
                  }}
                  placeholder="Enter the question text..."
                />
              </div>

              <div
                className="grid grid-2"
                style={{ gap: "20px", marginTop: "20px" }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                    }}
                  >
                    Option A *
                  </label>
                  <input
                    type="text"
                    name="option_a"
                    value={formData.option_a}
                    onChange={handleInputChange}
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

                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                    }}
                  >
                    Option B *
                  </label>
                  <input
                    type="text"
                    name="option_b"
                    value={formData.option_b}
                    onChange={handleInputChange}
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

                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                    }}
                  >
                    Option C *
                  </label>
                  <input
                    type="text"
                    name="option_c"
                    value={formData.option_c}
                    onChange={handleInputChange}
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

                <div>
                  <label
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                    }}
                  >
                    Option D *
                  </label>
                  <input
                    type="text"
                    name="option_d"
                    value={formData.option_d}
                    onChange={handleInputChange}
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
              </div>

              <div style={{ marginTop: "20px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "600",
                  }}
                >
                  Correct Answer *
                </label>
                <select
                  name="correct_answer"
                  value={formData.correct_answer}
                  onChange={handleInputChange}
                  required
                  style={{
                    width: "200px",
                    padding: "12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    fontSize: "1rem",
                  }}
                >
                  <option value="">Select Correct Answer</option>
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                  <option value="D">D</option>
                </select>
              </div>

              <div style={{ marginTop: "24px" }}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary"
                  style={{ marginRight: "16px" }}
                >
                  {submitting ? "Adding Question..." : "Add Question"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Statistics */}
        <div className="card" style={{ marginBottom: "32px" }}>
          <h2 style={{ color: "var(--primary-blue)", marginBottom: "20px" }}>
            Question Statistics
          </h2>
          <div className="grid grid-4">
            {courses.map((course) => (
              <div
                key={course}
                style={{
                  textAlign: "center",
                  padding: "16px",
                  background: "#f8f9fa",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{
                    color: "var(--primary-orange)",
                    fontSize: "2rem",
                    fontWeight: "700",
                    marginBottom: "8px",
                  }}
                >
                  {stats[course] || 0}
                </div>
                <div style={{ color: "#666", fontSize: "0.9rem" }}>
                  {course}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter */}
        <div className="card" style={{ marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h2 style={{ color: "var(--primary-blue)", margin: 0 }}>
              Questions List
            </h2>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              style={{
                padding: "8px 12px",
                border: "1px solid var(--border)",
                borderRadius: "6px",
                fontSize: "1rem",
              }}
            >
              <option value="">All Courses</option>
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
            </div>
          ) : (
            <div>
              {questions.length === 0 ? (
                <p
                  style={{
                    textAlign: "center",
                    color: "#666",
                    padding: "40px",
                  }}
                >
                  {selectedCourse
                    ? `No questions found for ${selectedCourse}`
                    : "No questions found"}
                </p>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "0.9rem",
                    }}
                  >
                    <thead>
                      <tr style={{ background: "#f8f9fa" }}>
                        <th
                          style={{
                            padding: "12px",
                            textAlign: "left",
                            borderBottom: "2px solid #ddd",
                            fontWeight: "600",
                          }}
                        >
                          #
                        </th>
                        <th
                          style={{
                            padding: "12px",
                            textAlign: "left",
                            borderBottom: "2px solid #ddd",
                            fontWeight: "600",
                          }}
                        >
                          Course
                        </th>
                        <th
                          style={{
                            padding: "12px",
                            textAlign: "left",
                            borderBottom: "2px solid #ddd",
                            fontWeight: "600",
                          }}
                        >
                          Question
                        </th>
                        <th
                          style={{
                            padding: "12px",
                            textAlign: "left",
                            borderBottom: "2px solid #ddd",
                            fontWeight: "600",
                          }}
                        >
                          Category
                        </th>
                        <th
                          style={{
                            padding: "12px",
                            textAlign: "left",
                            borderBottom: "2px solid #ddd",
                            fontWeight: "600",
                          }}
                        >
                          Correct Answer
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {questions.map((question, index) => (
                        <tr
                          key={question.id}
                          style={{
                            borderBottom: "1px solid #eee",
                          }}
                        >
                          <td style={{ padding: "12px" }}>{index + 1}</td>
                          <td style={{ padding: "12px" }}>
                            <span
                              style={{
                                background: "var(--primary-blue)",
                                color: "white",
                                padding: "4px 8px",
                                borderRadius: "4px",
                                fontSize: "0.8rem",
                              }}
                            >
                              {question.course}
                            </span>
                          </td>
                          <td style={{ padding: "12px", maxWidth: "300px" }}>
                            {question.question_text.length > 100
                              ? question.question_text.substring(0, 100) + "..."
                              : question.question_text}
                          </td>
                          <td style={{ padding: "12px" }}>
                            <span
                              style={{
                                background:
                                  question.category === "theory"
                                    ? "var(--primary-orange)"
                                    : "#28a745",
                                color: "white",
                                padding: "4px 8px",
                                borderRadius: "4px",
                                fontSize: "0.8rem",
                                textTransform: "capitalize",
                              }}
                            >
                              {question.category}
                            </span>
                          </td>
                          <td style={{ padding: "12px" }}>
                            <strong>{question.correct_answer}</strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
