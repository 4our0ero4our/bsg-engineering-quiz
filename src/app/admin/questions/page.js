"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CustomAlert from "../../../components/CustomAlert";

export default function AdminQuestions() {
  const router = useRouter();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [alert, setAlert] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info",
    showConfirm: false,
    onConfirm: null,
  });

  const [formData, setFormData] = useState({
    course: "",
    question_text: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_answer: "",
    category: "theory",
    image_url: "",
  });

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
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await fetch("/api/questions");
      const data = await response.json();
      if (data.success) {
        setQuestions(data.questions);
      }
    } catch (error) {
      console.error("Error fetching questions:", error);
      showAlert("Error", "Failed to fetch questions", "error");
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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
    setFormData({ ...formData, image_url: "" });
  };

  const resetForm = () => {
    setFormData({
      course: "",
      question_text: "",
      option_a: "",
      option_b: "",
      option_c: "",
      option_d: "",
      correct_answer: "",
      category: "theory",
      image_url: "",
    });
    setImageFile(null);
    setImagePreview("");
    setEditingQuestion(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      let imageUrl = formData.image_url;

      // Upload image if selected
      if (imageFile) {
        const formDataImage = new FormData();
        formDataImage.append("image", imageFile);

        const imageResponse = await fetch("/api/upload-image", {
          method: "POST",
          body: formDataImage,
        });

        if (imageResponse.ok) {
          const imageData = await imageResponse.json();
          imageUrl = imageData.imageUrl;
        } else {
          const errorData = await imageResponse.json();
          throw new Error(errorData.error || "Failed to upload image");
        }
      }

      const url = editingQuestion
        ? `/api/questions/${editingQuestion.id}`
        : "/api/questions";

      const method = editingQuestion ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, image_url: imageUrl }),
      });

      const data = await response.json();

      if (data.success) {
        showAlert(
          "Success",
          editingQuestion
            ? "Question updated successfully!"
            : "Question added successfully!",
          "success"
        );
        resetForm();
        fetchQuestions();
      } else {
        throw new Error(data.error || "Failed to save question");
      }
    } catch (error) {
      console.error("Error saving question:", error);
      showAlert("Error", error.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setFormData({
      course: question.course,
      question_text: question.question_text,
      option_a: question.option_a,
      option_b: question.option_b,
      option_c: question.option_c,
      option_d: question.option_d,
      correct_answer: question.correct_answer,
      category: question.category,
      image_url: question.image_url || "",
    });
    if (question.image_url) {
      setImagePreview(question.image_url);
    }
  };

  const handleDeleteQuestion = (questionId) => {
    setAlert({
      isOpen: true,
      title: "Delete Question",
      message:
        "Are you sure you want to delete this question? This action cannot be undone.",
      type: "warning",
      showConfirm: true,
      onConfirm: () => performDelete(questionId),
    });
  };

  const performDelete = async (questionId) => {
    try {
      const response = await fetch(`/api/questions/${questionId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        showAlert("Success", "Question deleted successfully!", "success");
        fetchQuestions();
      } else {
        throw new Error(data.error || "Failed to delete question");
      }
    } catch (error) {
      console.error("Error deleting question:", error);
      showAlert("Error", error.message, "error");
    }
  };

  const showAlert = (
    title,
    message,
    type = "info",
    showConfirm = false,
    onConfirm = null
  ) => {
    setAlert({
      isOpen: true,
      title,
      message,
      type,
      showConfirm,
      onConfirm,
    });
  };

  const closeAlert = () => {
    setAlert({ ...alert, isOpen: false });
  };

  const filteredQuestions =
    selectedCourse === "all"
      ? questions
      : questions.filter((q) => q.course === selectedCourse);

  if (loading) {
    return (
      <div className="admin-page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="container">
        {/* Header */}
        <div className="admin-header">
          <div className="header-content">
            <button
              onClick={() => router.push("/admin")}
              className="back-button"
              title="Back to Admin Dashboard"
            >
              ← Back to Dashboard
            </button>
            <div className="header-text">
              <h1 className="admin-title">Question Management</h1>
              <p className="admin-subtitle">
                Add, edit, and manage quiz questions for all engineering courses
              </p>
            </div>
          </div>
        </div>

        {/* Add/Edit Question Form */}
        <div className="form-card">
          <h2 className="form-title">
            {editingQuestion ? "Edit Question" : "Add New Question"}
          </h2>

          <form onSubmit={handleSubmit} className="question-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="course" className="form-label">
                  Course *
                </label>
                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  required
                  className="form-select"
                >
                  <option value="">Select Course</option>
                  {courses.map((course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="category" className="form-label">
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="theory">Theory</option>
                  <option value="calculation">Calculation</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="question_text" className="form-label">
                Question Text *
              </label>
              <textarea
                id="question_text"
                name="question_text"
                value={formData.question_text}
                onChange={handleInputChange}
                required
                rows="3"
                className="form-textarea"
                placeholder="Enter the question..."
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="option_a" className="form-label">
                  Option A *
                </label>
                <input
                  type="text"
                  id="option_a"
                  name="option_a"
                  value={formData.option_a}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="Enter option A"
                />
              </div>

              <div className="form-group">
                <label htmlFor="option_b" className="form-label">
                  Option B *
                </label>
                <input
                  type="text"
                  id="option_b"
                  name="option_b"
                  value={formData.option_b}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="Enter option B"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="option_c" className="form-label">
                  Option C *
                </label>
                <input
                  type="text"
                  id="option_c"
                  name="option_c"
                  value={formData.option_c}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="Enter option C"
                />
              </div>

              <div className="form-group">
                <label htmlFor="option_d" className="form-label">
                  Option D *
                </label>
                <input
                  type="text"
                  id="option_d"
                  name="option_d"
                  value={formData.option_d}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="Enter option D"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="correct_answer" className="form-label">
                Correct Answer *
              </label>
              <select
                id="correct_answer"
                name="correct_answer"
                value={formData.correct_answer}
                onChange={handleInputChange}
                required
                className="form-select"
              >
                <option value="">Select Correct Answer</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="image" className="form-label">
                Question Image (Optional)
              </label>
              <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleImageChange}
                className="form-file"
              />
              {imagePreview && (
                <div className="image-preview">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="preview-image"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    className="remove-image-btn"
                  >
                    Remove Image
                  </button>
                </div>
              )}
            </div>

            <div className="form-actions">
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary"
              >
                {submitting
                  ? editingQuestion
                    ? "Updating..."
                    : "Adding..."
                  : editingQuestion
                  ? "Update Question"
                  : "Add Question"}
              </button>
              {editingQuestion && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-secondary"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Statistics */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{questions.length}</div>
            <div className="stat-label">Total Questions</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {questions.filter((q) => q.category === "theory").length}
            </div>
            <div className="stat-label">Theory Questions</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {questions.filter((q) => q.category === "calculation").length}
            </div>
            <div className="stat-label">Calculation Questions</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {questions.filter((q) => q.image_url).length}
            </div>
            <div className="stat-label">Questions with Images</div>
          </div>
        </div>

        {/* Questions List */}
        <div className="questions-section">
          <div className="questions-header">
            <h2 className="questions-title">All Questions</h2>
            <div className="filter-controls">
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Courses</option>
                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="questions-table-container">
            <table className="questions-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Course</th>
                  <th>Question</th>
                  <th>Category</th>
                  <th>Correct Answer</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredQuestions.map((question, index) => (
                  <tr key={question.id}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="course-badge">{question.course}</span>
                    </td>
                    <td className="question-text">
                      {question.question_text.length > 100
                        ? `${question.question_text.substring(0, 100)}...`
                        : question.question_text}
                    </td>
                    <td>
                      <span className={`category-badge ${question.category}`}>
                        {question.category}
                      </span>
                    </td>
                    <td>
                      <strong className="correct-answer">
                        {question.correct_answer}
                      </strong>
                    </td>
                    <td>
                      {question.image_url ? (
                        <div className="image-indicator">📷</div>
                      ) : (
                        <div className="no-image">-</div>
                      )}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => handleEditQuestion(question)}
                          className="edit-btn"
                          title="Edit Question"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDeleteQuestion(question.id)}
                          className="delete-btn"
                          title="Delete Question"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Custom Alert */}
      <CustomAlert
        isOpen={alert.isOpen}
        onClose={closeAlert}
        title={alert.title}
        message={alert.message}
        type={alert.type}
        showConfirm={alert.showConfirm}
        onConfirm={alert.onConfirm}
      />

      <style jsx>{`
        .admin-page {
          min-height: 100vh;
          background: var(--gray-light);
          padding: 2rem 0;
        }

        .admin-header {
          margin-bottom: 3rem;
        }

        .header-content {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .back-button {
          background: var(--gray-light);
          color: var(--gray-dark);
          border: 1px solid #d1d5db;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
          white-space: nowrap;
        }

        .back-button:hover {
          background: #e5e7eb;
          border-color: #9ca3af;
        }

        .header-text {
          flex: 1;
          text-align: center;
        }

        .admin-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 1rem;
        }

        .admin-subtitle {
          font-size: 1.125rem;
          color: var(--gray-medium);
        }

        .form-card {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          padding: 2rem;
          margin-bottom: 3rem;
        }

        .form-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-dark);
          margin-bottom: 2rem;
        }

        .question-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-label {
          font-weight: 600;
          color: var(--gray-dark);
        }

        .form-input,
        .form-select,
        .form-textarea {
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
          transition: var(--transition);
        }

        .form-input:focus,
        .form-select:focus,
        .form-textarea:focus {
          outline: none;
          border-color: var(--orange-light);
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .form-file {
          padding: 0.5rem;
          border: 2px dashed #d1d5db;
          border-radius: 0.5rem;
          background: var(--gray-light);
          cursor: pointer;
        }

        .form-file:hover {
          border-color: var(--orange-light);
        }

        .image-preview {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-top: 1rem;
        }

        .preview-image {
          width: 100px;
          height: 100px;
          object-fit: cover;
          border-radius: 0.5rem;
          border: 2px solid #d1d5db;
        }

        .remove-image-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          cursor: pointer;
          font-size: 0.875rem;
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .stat-card {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          padding: 2rem;
          text-align: center;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: bold;
          color: var(--orange-light);
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: var(--gray-medium);
          font-weight: 500;
        }

        .questions-section {
          background: white;
          border-radius: var(--border-radius);
          box-shadow: var(--shadow-light);
          overflow: hidden;
        }

        .questions-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2rem;
          border-bottom: 1px solid var(--gray-light);
        }

        .questions-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--gray-dark);
        }

        .filter-select {
          padding: 0.5rem 1rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 1rem;
        }

        .questions-table-container {
          overflow-x: auto;
        }

        .questions-table {
          width: 100%;
          border-collapse: collapse;
        }

        .questions-table th,
        .questions-table td {
          padding: 1rem;
          text-align: left;
          border-bottom: 1px solid var(--gray-light);
        }

        .questions-table th {
          background: var(--gray-light);
          font-weight: 600;
          color: var(--gray-dark);
        }

        .course-badge {
          background: var(--orange-light);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .question-text {
          max-width: 300px;
          line-height: 1.4;
        }

        .category-badge {
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .category-badge.theory {
          background: #dbeafe;
          color: #1e40af;
        }

        .category-badge.calculation {
          background: #fef3c7;
          color: #92400e;
        }

        .correct-answer {
          color: #10b981;
        }

        .image-indicator {
          font-size: 1.25rem;
        }

        .no-image {
          color: var(--gray-medium);
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .edit-btn,
        .delete-btn {
          background: none;
          border: none;
          font-size: 1.25rem;
          cursor: pointer;
          padding: 0.25rem;
          border-radius: 0.25rem;
          transition: var(--transition);
        }

        .edit-btn:hover {
          background: var(--gray-light);
        }

        .delete-btn:hover {
          background: #fee2e2;
        }

        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }

          .questions-header {
            flex-direction: column;
            gap: 1rem;
            align-items: stretch;
          }

          .questions-table {
            font-size: 0.875rem;
          }

          .questions-table th,
          .questions-table td {
            padding: 0.75rem 0.5rem;
          }

          .question-text {
            max-width: 200px;
          }
        }
      `}</style>
    </div>
  );
}
