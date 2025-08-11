"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function QuizPage() {
  const [currentView, setCurrentView] = useState("welcome"); // welcome, course-select, quiz, finalist
  const [selectedCourse, setSelectedCourse] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [finalistQuestions, setFinalistQuestions] = useState([]);
  const [finalistIndex, setFinalistIndex] = useState(0);
  const [partners, setPartners] = useState([]);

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
    fetchPartners();
  }, []);

  useEffect(() => {
    let timer;
    if (isTimerActive && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0) {
      setIsTimerActive(false);
      if (currentView === "finalist") {
        nextFinalistQuestion();
      }
    }
    return () => clearTimeout(timer);
  }, [timeLeft, isTimerActive, currentView]);

  const fetchPartners = async () => {
    try {
      const response = await fetch("/api/partners");
      const data = await response.json();
      if (data.success) {
        setPartners(data.partners);
      }
    } catch (error) {
      console.error("Error fetching partners:", error);
    }
  };

  const fetchQuestions = async (course) => {
    try {
      const response = await fetch(
        `/api/questions?course=${encodeURIComponent(course)}`
      );
      const data = await response.json();
      if (data.success) {
        setQuestions(data.questions);
      }
    } catch (error) {
      console.error("Error fetching questions:", error);
    }
  };

  const startQuiz = () => {
    setCurrentView("course-select");
  };

  const selectCourse = async (course) => {
    setSelectedCourse(course);
    await fetchQuestions(course);
    setCurrentView("quiz");
  };

  const selectQuestion = (questionIndex) => {
    const question = questions[questionIndex];
    const isAnswered = answeredQuestions.some((aq) => aq.id === question.id);

    if (isAnswered) {
      // Show the answered question for review
      const answeredQuestion = answeredQuestions.find(
        (aq) => aq.id === question.id
      );
      setCurrentQuestion({
        ...question,
        selectedAnswer: answeredQuestion.selectedAnswer,
      });
      setSelectedAnswer(answeredQuestion.selectedAnswer);
    } else {
      // Show new question
      setCurrentQuestion(question);
      setSelectedAnswer("");
      setTimeLeft(30);
      setIsTimerActive(true);
    }
  };

  const selectAnswer = (answer) => {
    if (answeredQuestions.some((aq) => aq.id === currentQuestion.id)) {
      return; // Question already answered
    }

    setSelectedAnswer(answer);
    setIsTimerActive(false);

    // Mark question as answered
    const newAnsweredQuestion = {
      id: currentQuestion.id,
      selectedAnswer: answer,
      isCorrect: answer === currentQuestion.correct_answer,
    };

    setAnsweredQuestions([...answeredQuestions, newAnsweredQuestion]);
  };

  const backToQuestionGrid = () => {
    setCurrentQuestion(null);
    setSelectedAnswer("");
    setIsTimerActive(false);
  };

  const startFinalistMode = async () => {
    // Get 15 random questions from all courses
    try {
      const allQuestions = [];
      for (const course of courses) {
        const response = await fetch(
          `/api/questions?course=${encodeURIComponent(course)}`
        );
        const data = await response.json();
        if (data.success) {
          allQuestions.push(...data.questions);
        }
      }

      // Shuffle and take 15 questions
      const shuffled = allQuestions.sort(() => 0.5 - Math.random());
      setFinalistQuestions(shuffled.slice(0, 15));
      setFinalistIndex(0);
      setCurrentView("finalist");
      setTimeLeft(15);
      setIsTimerActive(true);
    } catch (error) {
      console.error("Error preparing finalist questions:", error);
    }
  };

  const nextFinalistQuestion = () => {
    if (finalistIndex < finalistQuestions.length - 1) {
      setFinalistIndex(finalistIndex + 1);
      setTimeLeft(15);
      setIsTimerActive(true);
    } else {
      // Quiz finished
      setCurrentView("finished");
    }
  };

  const resetQuiz = () => {
    setCurrentView("welcome");
    setSelectedCourse("");
    setQuestions([]);
    setCurrentQuestion(null);
    setAnsweredQuestions([]);
    setSelectedAnswer("");
    setTimeLeft(30);
    setIsTimerActive(false);
    setFinalistQuestions([]);
    setFinalistIndex(0);
  };

  // Welcome Screen
  if (currentView === "welcome") {
    return (
      <div
        className="quiz-fullscreen"
        style={{
          background:
            "linear-gradient(135deg, var(--primary-blue) 0%, #2a4d73 100%)",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "40px",
        }}
      >
        <div style={{ maxWidth: "800px" }}>
          <div style={{ marginBottom: "40px" }}>
            <Image
              src="/assets/logo.png"
              alt="BSG Logo"
              width={300}
              height={100}
              style={{ marginBottom: "20px" }}
            />
          </div>

          <h1
            style={{
              fontSize: "3rem",
              marginBottom: "24px",
              color: "white",
            }}
          >
            Welcome to BSG Engineering Quiz Championship
          </h1>

          <p
            style={{
              fontSize: "1.3rem",
              marginBottom: "40px",
              opacity: 0.9,
              lineHeight: "1.6",
            }}
          >
            Welcome participants, spectators, esteemed partners, judges, and
            special guests to this exciting engineering knowledge competition
            featuring questions from all major engineering disciplines.
          </p>

          {/* Partner Carousel */}
          {partners.length > 0 && (
            <div style={{ marginBottom: "40px" }}>
              <h3
                style={{ marginBottom: "20px", color: "var(--primary-orange)" }}
              >
                Proudly Supported By Our Partners
              </h3>
              <div className="carousel">
                <div className="carousel-track">
                  {partners.concat(partners).map((partner, index) => (
                    <div
                      key={`${partner.id}-${index}`}
                      className="carousel-item"
                    >
                      <div
                        style={{
                          background: "white",
                          padding: "20px",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          height: "80px",
                          minWidth: "160px",
                        }}
                      >
                        <Image
                          src={partner.logo_url}
                          alt={partner.name}
                          width={120}
                          height={60}
                          style={{ objectFit: "contain" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <button
            onClick={startQuiz}
            style={{
              background: "var(--primary-orange)",
              color: "white",
              border: "none",
              padding: "20px 40px",
              borderRadius: "12px",
              fontSize: "1.4rem",
              fontWeight: "700",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Course Selection Screen
  if (currentView === "course-select") {
    return (
      <div
        className="quiz-fullscreen"
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "40px",
        }}
      >
        <div style={{ maxWidth: "1000px" }}>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "40px" }}>
            Select Engineering Course
          </h1>

          <div
            className="grid grid-3"
            style={{ gap: "20px", marginBottom: "40px" }}
          >
            {courses.map((course) => (
              <button
                key={course}
                onClick={() => selectCourse(course)}
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  border: "2px solid rgba(255, 255, 255, 0.3)",
                  color: "white",
                  padding: "30px 20px",
                  borderRadius: "12px",
                  fontSize: "1.2rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                  e.target.style.background = "var(--primary-orange)";
                  e.target.style.borderColor = "var(--primary-orange)";
                }}
                onMouseOut={(e) => {
                  e.target.style.background = "rgba(255, 255, 255, 0.1)";
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
                }}
              >
                {course}
              </button>
            ))}
          </div>

          <div
            style={{ display: "flex", gap: "20px", justifyContent: "center" }}
          >
            <button
              onClick={startFinalistMode}
              style={{
                background: "var(--primary-orange)",
                color: "white",
                border: "none",
                padding: "16px 32px",
                borderRadius: "8px",
                fontSize: "1.1rem",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Finalist Mode (15 Questions)
            </button>

            <button
              onClick={resetQuiz}
              style={{
                background: "rgba(255, 255, 255, 0.2)",
                color: "white",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                padding: "16px 32px",
                borderRadius: "8px",
                fontSize: "1.1rem",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Back to Welcome
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen - Question Grid
  if (currentView === "quiz" && !currentQuestion) {
    return (
      <div
        className="quiz-fullscreen"
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "40px",
        }}
      >
        <div style={{ maxWidth: "1000px" }}>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
            {selectedCourse}
          </h1>
          <p style={{ fontSize: "1.2rem", marginBottom: "40px", opacity: 0.8 }}>
            Select a question number (1-30)
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: "15px",
              marginBottom: "40px",
              maxWidth: "600px",
              margin: "0 auto 40px",
            }}
          >
            {Array.from({ length: Math.min(30, questions.length) }, (_, i) => {
              const isAnswered = answeredQuestions.some(
                (aq) => aq.id === questions[i]?.id
              );
              return (
                <button
                  key={i}
                  onClick={() => selectQuestion(i)}
                  disabled={i >= questions.length}
                  style={{
                    background: isAnswered
                      ? "var(--primary-orange)"
                      : "rgba(255, 255, 255, 0.1)",
                    border:
                      "2px solid " +
                      (isAnswered
                        ? "var(--primary-orange)"
                        : "rgba(255, 255, 255, 0.3)"),
                    color: "white",
                    padding: "15px",
                    borderRadius: "8px",
                    fontSize: "1.1rem",
                    fontWeight: "600",
                    cursor: i < questions.length ? "pointer" : "not-allowed",
                    opacity: i < questions.length ? 1 : 0.5,
                    transition: "all 0.3s ease",
                  }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div
            style={{ display: "flex", gap: "20px", justifyContent: "center" }}
          >
            <button
              onClick={() => setCurrentView("course-select")}
              style={{
                background: "rgba(255, 255, 255, 0.2)",
                color: "white",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                padding: "16px 32px",
                borderRadius: "8px",
                fontSize: "1.1rem",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen - Question Display
  if (currentView === "quiz" && currentQuestion) {
    const isAnswered = answeredQuestions.some(
      (aq) => aq.id === currentQuestion.id
    );

    return (
      <div
        className="quiz-fullscreen"
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
        }}
      >
        <div style={{ maxWidth: "1000px", width: "100%" }}>
          {!isAnswered && <div className="quiz-timer">{timeLeft}</div>}

          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2
              style={{ fontSize: "1.5rem", marginBottom: "20px", opacity: 0.8 }}
            >
              {selectedCourse} - Question{" "}
              {questions.findIndex((q) => q.id === currentQuestion.id) + 1}
            </h2>
            <div className="quiz-question">{currentQuestion.question_text}</div>
          </div>

          <div className="quiz-options">
            {["A", "B", "C", "D"].map((option) => {
              const optionText =
                currentQuestion[`option_${option.toLowerCase()}`];
              const isSelected = selectedAnswer === option;
              const isCorrect = currentQuestion.correct_answer === option;
              const showCorrect = isAnswered && isCorrect;

              return (
                <button
                  key={option}
                  onClick={() => selectAnswer(option)}
                  disabled={isAnswered}
                  className={`quiz-option ${isSelected ? "selected" : ""}`}
                  style={{
                    background: showCorrect
                      ? "#28a745"
                      : isSelected
                      ? "var(--primary-orange)"
                      : "rgba(255, 255, 255, 0.1)",
                    borderColor: showCorrect
                      ? "#28a745"
                      : isSelected
                      ? "var(--primary-orange)"
                      : "rgba(255, 255, 255, 0.3)",
                    cursor: isAnswered ? "default" : "pointer",
                    opacity:
                      isAnswered && !isSelected && !showCorrect ? 0.6 : 1,
                  }}
                >
                  <strong>{option}.</strong> {optionText}
                </button>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <button
              onClick={backToQuestionGrid}
              style={{
                background: "rgba(255, 255, 255, 0.2)",
                color: "white",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                padding: "16px 32px",
                borderRadius: "8px",
                fontSize: "1.1rem",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Back to Questions
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Finalist Mode
  if (currentView === "finalist") {
    const currentFinalistQuestion = finalistQuestions[finalistIndex];

    if (!currentFinalistQuestion) {
      return (
        <div
          className="quiz-fullscreen"
          style={{
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div className="spinner"></div>
          <p style={{ marginTop: "20px" }}>Loading finalist questions...</p>
        </div>
      );
    }

    return (
      <div
        className="quiz-fullscreen"
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
        }}
      >
        <div style={{ maxWidth: "1000px", width: "100%" }}>
          <div className="quiz-timer">{timeLeft}</div>

          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2
              style={{ fontSize: "1.5rem", marginBottom: "20px", opacity: 0.8 }}
            >
              Finalist Question {finalistIndex + 1} of 15
            </h2>
            <div className="quiz-question">
              {currentFinalistQuestion.question_text}
            </div>
          </div>

          <div className="quiz-options">
            {["A", "B", "C", "D"].map((option) => {
              const optionText =
                currentFinalistQuestion[`option_${option.toLowerCase()}`];

              return (
                <div
                  key={option}
                  className="quiz-option"
                  style={{ cursor: "default" }}
                >
                  <strong>{option}.</strong> {optionText}
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <p style={{ fontSize: "1.2rem", opacity: 0.8 }}>
              Participants mark answers on their sheets
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Finished Screen
  if (currentView === "finished") {
    return (
      <div
        className="quiz-fullscreen"
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "40px",
        }}
      >
        <div style={{ maxWidth: "600px" }}>
          <div
            style={{
              color: "var(--primary-orange)",
              fontSize: "4rem",
              marginBottom: "20px",
            }}
          >
            🏆
          </div>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
            Quiz Complete!
          </h1>
          <p style={{ fontSize: "1.2rem", marginBottom: "40px", opacity: 0.9 }}>
            Thank you to all participants for an exciting competition. Results
            will be announced shortly by our judges.
          </p>

          <button
            onClick={resetQuiz}
            style={{
              background: "var(--primary-orange)",
              color: "white",
              border: "none",
              padding: "16px 32px",
              borderRadius: "8px",
              fontSize: "1.1rem",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Start New Quiz
          </button>
        </div>
      </div>
    );
  }

  return null;
}
