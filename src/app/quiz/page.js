"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import BSGLogo from "../../../public/assets/Nav_Logo.jpg";
import CustomAlert from "../../components/CustomAlert";
import partnerIEEE from "../../../public/assets/PartnerIEEE.png";
import partnerEureka from "../../../public/assets/PartnerEureka.jpg";
import partnerDSN from "../../../public/assets/PartnerDSN.jpg";
import partnerRain from "../../../public/assets/PartnerRain.jpg";

export default function QuizPage() {
  const router = useRouter();
  const [currentView, setCurrentView] = useState("welcome"); // welcome, course-select, quiz, finalist
  const [selectedCourse, setSelectedCourse] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [clickedQuestions, setClickedQuestions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [finalistQuestions, setFinalistQuestions] = useState([]);
  const [finalistIndex, setFinalistIndex] = useState(0);
  const [partners, setPartners] = useState([
    partnerIEEE,
    partnerEureka,
    partnerDSN,
    partnerRain,
  ]);
  const [sessionName, setSessionName] = useState("");
  const [showTimeoutAlert, setShowTimeoutAlert] = useState(false);

  const courses = [
    "Mathematics",
    "Chemistry",
    "Applied Mechanics",
    "Fluid Mechanics",
    "Thermodynamics",
    "Applied Electricity",
    "Programming",
  ];

  // Generate session name on component mount
  useEffect(() => {
    const sessionId = `quiz_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
    setSessionName(sessionId);
  }, []);

  // useEffect(() => {
  //   fetchPartners();
  // }, []);

  // Load session data on mount
  useEffect(() => {
    if (sessionName) {
      loadSessionData();
    }
  }, [sessionName]);

  useEffect(() => {
    let timer;
    if (isTimerActive && timeLeft > 0) {
      timer = setTimeout(() => {
        const newTimeLeft = timeLeft - 1;
        setTimeLeft(newTimeLeft);
        // Save session data every 5 seconds to persist timer state
        if (newTimeLeft % 5 === 0) {
          saveSessionData();
        }
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerActive(false);
      saveSessionData();
      handleTimeout();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, isTimerActive, currentView]);

  const loadSessionData = async () => {
    try {
      const response = await fetch(
        `/api/quiz/session?session_name=${sessionName}`
      );
      const data = await response.json();

      if (data.success && data.session) {
        setAnsweredQuestions(data.session.answered_questions || []);
        setClickedQuestions(data.session.clicked_questions || []);
        setSelectedCourse(data.session.current_course || "");

        if (data.session.current_course) {
          await fetchQuestions(data.session.current_course);

          // Restore timer state
          if (data.session.time_left !== undefined) {
            setTimeLeft(data.session.time_left);
          }
          if (data.session.is_timer_active !== undefined) {
            setIsTimerActive(data.session.is_timer_active);
          }

          // Restore current question if it exists
          if (data.session.current_question_id) {
            const questions = await fetchQuestions(data.session.current_course);
            const currentQuestion = questions.find(
              (q) => q.id === data.session.current_question_id
            );
            if (currentQuestion) {
              setCurrentQuestion(currentQuestion);

              // If timer was active, calculate remaining time
              if (
                data.session.is_timer_active &&
                data.session.timer_started_at
              ) {
                const timerStartedAt = new Date(data.session.timer_started_at);
                const now = new Date();
                const elapsedSeconds = Math.floor(
                  (now - timerStartedAt) / 1000
                );
                const remainingTime = Math.max(
                  0,
                  data.session.time_left - elapsedSeconds
                );
                setTimeLeft(remainingTime);

                if (remainingTime > 0) {
                  setIsTimerActive(true);
                } else {
                  setIsTimerActive(false);
                  // Handle timeout if time has run out
                  handleTimeout();
                }
              }
            }
          }

          setCurrentView("quiz");
        }
      }
    } catch (error) {
      console.error("Error loading session data:", error);
    }
  };

  const saveSessionData = async () => {
    try {
      const response = await fetch("/api/quiz/session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          session_name: sessionName,
          current_course: selectedCourse,
          answered_questions: answeredQuestions,
          clicked_questions: clickedQuestions,
          current_question_id: currentQuestion?.id || null,
          time_left: timeLeft,
          is_timer_active: isTimerActive,
          timer_started_at: isTimerActive ? new Date().toISOString() : null,
        }),
      });
    } catch (error) {
      console.error("Error saving session data:", error);
    }
  };

  const handleTimeout = () => {
    if (currentView === "quiz" && currentQuestion) {
      // Mark question as answered with no answer (timeout)
      const newAnsweredQuestion = {
        id: currentQuestion.id,
        selectedAnswer: null,
        isCorrect: false,
        isTimeout: true,
      };

      const updatedAnsweredQuestions = [
        ...answeredQuestions,
        newAnsweredQuestion,
      ];
      setAnsweredQuestions(updatedAnsweredQuestions);

      // Show timeout alert
      setShowTimeoutAlert(true);

      // Save session data
      saveSessionData();
    } else if (currentView === "finalist") {
      nextFinalistQuestion();
    }
  };

  // const fetchPartners = async () => {
  //   try {
  //     const response = await fetch("/api/partners");
  //     const data = await response.json();
  //     if (data.success) {
  //       setPartners(data.partners);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching partners:", error);
  //   }
  // };

  const fetchQuestions = async (course) => {
    try {
      const response = await fetch(
        `/api/questions?course=${encodeURIComponent(course)}`
      );
      const data = await response.json();
      if (data.success) {
        setQuestions(data.questions);
        return data.questions;
      }
      return [];
    } catch (error) {
      console.error("Error fetching questions:", error);
      return [];
    }
  };

  const startQuiz = () => {
    setCurrentView("course-select");
  };

  const selectCourse = async (course) => {
    setSelectedCourse(course);
    await fetchQuestions(course);
    setCurrentView("quiz");
    await saveSessionData();
  };

  const selectQuestion = (questionIndex) => {
    const question = questions[questionIndex];
    if (!question) {
      return;
    }
    const isAnswered = answeredQuestions.some((aq) => aq.id === question.id);
    const isClicked = clickedQuestions.some((cq) => cq.id === question.id);

    // Mark question as clicked if not already clicked
    if (!isClicked) {
      const newClickedQuestion = {
        id: question.id,
        clickedAt: new Date().toISOString(),
      };
      const updatedClickedQuestions = [...clickedQuestions, newClickedQuestion];
      setClickedQuestions(updatedClickedQuestions);
    }

    if (isAnswered) {
      // Show the answered question for review
      const answeredQuestion = answeredQuestions.find(
        (aq) => aq.id === question.id
      );
      setCurrentQuestion({
        ...question,
        selectedAnswer: answeredQuestion.selectedAnswer,
        isTimeout: answeredQuestion.isTimeout,
      });
      setSelectedAnswer(answeredQuestion.selectedAnswer);
    } else {
      // Show new question
      setCurrentQuestion(question);
      setSelectedAnswer("");
      setTimeLeft(30);
      setIsTimerActive(true);
    }

    // Save session data after updating state
    setTimeout(() => saveSessionData(), 100);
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
      isTimeout: false,
    };

    const updatedAnsweredQuestions = [
      ...answeredQuestions,
      newAnsweredQuestion,
    ];
    setAnsweredQuestions(updatedAnsweredQuestions);
    saveSessionData();
  };

  const backToQuestionGrid = () => {
    setCurrentQuestion(null);
    setSelectedAnswer("");
    setIsTimerActive(false);
    saveSessionData();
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
    setClickedQuestions([]);
    setSelectedAnswer("");
    setTimeLeft(30);
    setIsTimerActive(false);
    setFinalistQuestions([]);
    setFinalistIndex(0);
    setShowTimeoutAlert(false);

    // Generate new session name
    const sessionId = `quiz_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
    setSessionName(sessionId);
  };

  // Welcome Screen
  if (currentView === "welcome") {
    return (
      <div className="quiz-welcome">
        <button
          onClick={() => router.push("/admin")}
          className="back-button"
          title="Back to Admin Dashboard"
        >
          ← Back to Admin
        </button>
        <div className="welcome-content">
          <div className="welcome-logo">
            <Image src={BSGLogo} alt="BSG Logo" width={250} height={70} />
          </div>

          <h1 className="welcome-title">
            Welcome to the BSG Engineering Quiz Championship
          </h1>

          <p className="welcome-description">
            Welcome participants, spectators, esteemed partners, judges, and
            special guests to this exciting engineering knowledge competition
            featuring questions from all major engineering disciplines.
          </p>

          {/* Partner Carousel */}
          {partners.length > 0 && (
            <div className="partner-section">
              <h3 className="partner-title">
                Proudly Supported By Our Partners
              </h3>
              <div className="partner-carousel">
                <div className="carousel-track">
                  {partners.concat(partners).map((partner, index) => (
                    <div
                      key={`${partner.id}-${index}`}
                      className="carousel-item"
                    >
                      <div className="partner-logo">
                        <Image
                          src={partner}
                          alt="Partner Logo"
                          className="partner-image"
                          width={400}
                          height={200}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <button onClick={startQuiz} className="start-quiz-btn">
            Start Quiz
          </button>
        </div>

        <style jsx>{`
          .quiz-welcome {
            min-height: 100vh;
            background: linear-gradient(
              135deg,
              var(--primary-blue) 0%,
              #2a4d73 100%
            );
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            color: white;
            position: relative;
          }

          .back-button {
            position: absolute;
            top: 2rem;
            left: 2rem;
            background: rgba(255, 255, 255, 0.1);
            color: white;
            border: 1px solid rgba(255, 255, 255, 0.3);
            padding: 0.75rem 1.5rem;
            border-radius: 0.5rem;
            font-size: 1rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
          }

          .back-button:hover {
            background: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.5);
          }

          .welcome-content {
            max-width: 800px;
            text-align: center;
          }

          .welcome-logo {
            margin-bottom: 2rem;
          }

          .logo-container {
            width: 4rem;
            height: 4rem;
            background: var(--orange-light);
            border-radius: 0.75rem;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto;
          }

          .logo-text {
            color: white;
            font-weight: bold;
            font-size: 1.5rem;
          }

          .welcome-title {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 1.5rem;
            line-height: 1.2;
          }

          .welcome-description {
            font-size: 1.25rem;
            opacity: 0.9;
            line-height: 1.6;
            margin-bottom: 3rem;
          }

          .partner-section {
            margin-bottom: 3rem;
          }

          .partner-title {
            color: var(--orange-light);
            margin-bottom: 1.5rem;
            font-size: 1.25rem;
          }

          .partner-carousel {
            overflow: hidden;
            margin: 0 auto;
            max-width: 2000px;
          }

          .carousel-track {
            display: flex;
            animation: carousel 20s linear infinite;
          }

          .carousel-item {
            flex-shrink: 0;
            margin: 0 1rem;
          }

          .partner-logo {
            background: white;
            padding: 1rem;
            border-radius: 0.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            // height: 4rem;
            min-width: 8rem;
          }

          .partner-image {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
          }

          .start-quiz-btn {
            background: var(--orange-light);
            color: white;
            border: none;
            padding: 1.25rem 2.5rem;
            border-radius: 0.75rem;
            font-size: 1.25rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .start-quiz-btn:hover {
            background: var(--orange-dark);
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(249, 115, 22, 0.3);
          }

          @keyframes carousel {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          @media (max-width: 768px) {
            .welcome-title {
              font-size: 2rem;
            }

            .welcome-description {
              font-size: 1.125rem;
            }
          }
        `}</style>
      </div>
    );
  }

  // Course Selection Screen
  if (currentView === "course-select") {
    return (
      <div className="quiz-course-select">
        <div className="course-content">
          <h1 className="course-title">Select Engineering Course</h1>

          <div className="course-grid">
            {courses.map((course) => (
              <button
                key={course}
                onClick={() => selectCourse(course)}
                className="course-btn"
              >
                {course}
              </button>
            ))}
          </div>

          <div className="course-actions">
            <button onClick={startFinalistMode} className="finalist-btn">
              Finalist Mode (15 Questions)
            </button>

            <button onClick={resetQuiz} className="back-btn">
              Back to Welcome
            </button>
          </div>
        </div>

        <style jsx>{`
          .quiz-course-select {
            min-height: 100vh;
            background: linear-gradient(
              135deg,
              var(--primary-blue) 0%,
              #2a4d73 100%
            );
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            color: white;
          }

          .course-content {
            max-width: 1000px;
            text-align: center;
          }

          .course-title {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 3rem;
          }

          .course-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            margin-bottom: 3rem;
          }

          .course-btn {
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
            padding: 2rem 1.5rem;
            border-radius: 0.75rem;
            font-size: 1.25rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .course-btn:hover {
            background: var(--orange-light);
            border-color: var(--orange-light);
            transform: translateY(-4px);
          }

          .course-actions {
            display: flex;
            gap: 1.5rem;
            justify-content: center;
            flex-wrap: wrap;
          }

          .finalist-btn {
            background: var(--orange-light);
            color: white;
            border: none;
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            font-size: 1.125rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .finalist-btn:hover {
            background: var(--orange-dark);
            transform: translateY(-2px);
          }

          .back-btn {
            background: rgba(255, 255, 255, 0.2);
            color: white;
            border: 1px solid rgba(255, 255, 255, 0.3);
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            font-size: 1.125rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .back-btn:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
          }

          @media (max-width: 768px) {
            .course-title {
              font-size: 2rem;
            }

            .course-grid {
              grid-template-columns: 1fr;
            }

            .course-actions {
              flex-direction: column;
              align-items: center;
            }
          }
        `}</style>
      </div>
    );
  }

  // Quiz Screen - Question Grid
  if (currentView === "quiz" && !currentQuestion) {
    // Show loading state if questions are not loaded yet
    if (questions.length === 0) {
      return (
        <div className="quiz-grid">
          <div className="quiz-content">
            <h1 className="quiz-title">{selectedCourse}</h1>
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading questions...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="quiz-grid">
        <div className="quiz-content">
          <h1 className="quiz-title">{selectedCourse}</h1>
          <p className="quiz-subtitle">Select a question number (1-30)</p>

          <div className="question-grid">
            {Array.from({ length: Math.min(30, questions.length) }, (_, i) => {
              const isAnswered = answeredQuestions.some(
                (aq) => aq.id === questions[i]?.id
              );
              const isClicked = clickedQuestions.some(
                (cq) => cq.id === questions[i]?.id
              );
              return (
                <button
                  key={i}
                  onClick={() => selectQuestion(i)}
                  disabled={i >= questions.length}
                  className={`question-btn ${isAnswered ? "answered" : ""} ${
                    isClicked && !isAnswered ? "clicked" : ""
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div className="quiz-actions">
            <button
              onClick={() => setCurrentView("course-select")}
              className="back-btn"
            >
              Back to Courses
            </button>
          </div>
        </div>

        <style jsx>{`
          .quiz-grid {
            min-height: 100vh;
            background: linear-gradient(
              135deg,
              var(--primary-blue) 0%,
              #2a4d73 100%
            );
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            color: white;
          }

          .quiz-content {
            max-width: 1000px;
            text-align: center;
          }

          .quiz-title {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 1rem;
          }

          .quiz-subtitle {
            font-size: 1.25rem;
            opacity: 0.8;
            margin-bottom: 3rem;
          }

          .question-grid {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 1rem;
            margin-bottom: 3rem;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
          }

          .question-btn {
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
            padding: 1rem;
            border-radius: 0.5rem;
            font-size: 1.125rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            opacity: 1;
          }

          .question-btn:hover:not(:disabled) {
            background: var(--orange-light);
            border-color: var(--orange-light);
            transform: translateY(-2px);
          }

          .question-btn.answered {
            background: var(--orange-light);
            border-color: var(--orange-light);
          }

          .question-btn.clicked {
            background: rgba(255, 193, 7, 0.3);
            border-color: rgba(255, 193, 7, 0.5);
          }

          .question-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }

          .quiz-actions {
            display: flex;
            justify-content: center;
          }

          .back-btn {
            background: rgba(255, 255, 255, 0.2);
            color: white;
            border: 1px solid rgba(255, 255, 255, 0.3);
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            font-size: 1.125rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .back-btn:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
          }

          .loading-spinner {
            width: 3rem;
            height: 3rem;
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-top: 3px solid white;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 2rem auto;
          }

          .loading-text {
            font-size: 1.125rem;
            opacity: 0.8;
            text-align: center;
          }

          @keyframes spin {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

          @media (max-width: 768px) {
            .quiz-title {
              font-size: 2rem;
            }

            .question-grid {
              grid-template-columns: repeat(4, 1fr);
            }
          }

          @media (max-width: 480px) {
            .question-grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }
        `}</style>
      </div>
    );
  }

  // Quiz Screen - Question Display
  if (currentView === "quiz" && currentQuestion) {
    const isAnswered = answeredQuestions.some(
      (aq) => aq.id === currentQuestion.id
    );

    return (
      <div className="quiz-question">
        <div className="question-content">
          {!isAnswered && (
            <div className="quiz-timer">
              <div className="timer-circle">
                <span className="timer-text">{timeLeft}</span>
              </div>
            </div>
          )}

          <div className="question-header">
            <h2 className="question-title">
              {selectedCourse} - Question{" "}
              {questions.findIndex((q) => q.id === currentQuestion.id) + 1}
            </h2>
            <div className="question-text">{currentQuestion.question_text}</div>
            {currentQuestion.image_url && (
              <div className="question-image">
                <img
                  src={currentQuestion.image_url}
                  alt="Question"
                  className="image-display"
                />
              </div>
            )}
          </div>

          <div className="options-grid">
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
                  className={`option-btn ${isSelected ? "selected" : ""} ${
                    showCorrect ? "correct" : ""
                  }`}
                >
                  <span className="option-letter">{option}.</span>
                  <span className="option-text">{optionText}</span>
                </button>
              );
            })}
          </div>

          <div className="question-actions">
            <button onClick={backToQuestionGrid} className="back-btn">
              Back to Questions
            </button>
          </div>
        </div>

        <style jsx>{`
          .quiz-question {
            min-height: 100vh;
            background: linear-gradient(
              135deg,
              var(--primary-blue) 0%,
              #2a4d73 100%
            );
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            color: white;
          }

          .question-content {
            max-width: 1000px;
            width: 100%;
          }

          .quiz-timer {
            position: absolute;
            top: 2rem;
            right: 2rem;
          }

          .timer-circle {
            width: 4rem;
            height: 4rem;
            background: var(--orange-light);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 3px solid white;
            animation: pulse 1s infinite;
          }

          .timer-text {
            font-size: 1.5rem;
            font-weight: bold;
            color: white;
          }

          @keyframes pulse {
            0%,
            100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
          }

          .question-header {
            text-align: center;
            margin-bottom: 3rem;
          }

          .question-title {
            font-size: 1.5rem;
            opacity: 0.8;
            margin-bottom: 1.5rem;
          }

          .question-text {
            font-size: 1.5rem;
            line-height: 1.6;
            margin-bottom: 2rem;
            font-weight: 500;
          }

          .question-image {
            margin-top: 1.5rem;
          }

          .image-display {
            max-width: 100%;
            max-height: 300px;
            border-radius: 0.5rem;
            border: 2px solid rgba(255, 255, 255, 0.2);
          }

          .options-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1rem;
            margin-bottom: 3rem;
          }

          .option-btn {
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
            padding: 1.5rem;
            border-radius: 0.75rem;
            font-size: 1.125rem;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: left;
            display: flex;
            align-items: center;
            gap: 1rem;
          }

          .option-btn:hover:not(:disabled) {
            background: rgba(255, 255, 255, 0.2);
            transform: translateY(-2px);
          }

          .option-btn.selected {
            background: var(--orange-light);
            border-color: var(--orange-light);
          }

          .option-btn.correct {
            background: #10b981;
            border-color: #10b981;
          }

          .option-btn:disabled {
            cursor: default;
          }

          .option-btn:disabled:not(.selected):not(.correct) {
            opacity: 0.6;
          }

          .option-letter {
            font-weight: bold;
            font-size: 1.25rem;
            min-width: 2rem;
          }

          .option-text {
            flex: 1;
          }

          .question-actions {
            text-align: center;
          }

          .back-btn {
            background: rgba(255, 255, 255, 0.2);
            color: white;
            border: 1px solid rgba(255, 255, 255, 0.3);
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            font-size: 1.125rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .back-btn:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
          }

          @media (max-width: 768px) {
            .quiz-timer {
              position: relative;
              top: auto;
              right: auto;
              margin-bottom: 2rem;
            }

            .question-text {
              font-size: 1.25rem;
            }

            .option-btn {
              padding: 1.25rem;
              font-size: 1rem;
            }
          }
        `}</style>
      </div>
    );
  }

  // Finalist Mode
  if (currentView === "finalist") {
    const currentFinalistQuestion = finalistQuestions[finalistIndex];

    if (!currentFinalistQuestion) {
      return (
        <div className="quiz-loading">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading finalist questions...</p>

          <style jsx>{`
            .quiz-loading {
              min-height: 100vh;
              background: linear-gradient(
                135deg,
                var(--primary-blue) 0%,
                #2a4d73 100%
              );
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              color: white;
            }

            .loading-spinner {
              width: 3rem;
              height: 3rem;
              border: 3px solid rgba(255, 255, 255, 0.3);
              border-top: 3px solid white;
              border-radius: 50%;
              animation: spin 1s linear infinite;
              margin-bottom: 1rem;
            }

            @keyframes spin {
              0% {
                transform: rotate(0deg);
              }
              100% {
                transform: rotate(360deg);
              }
            }

            .loading-text {
              font-size: 1.125rem;
              opacity: 0.8;
            }
          `}</style>
        </div>
      );
    }

    return (
      <div className="quiz-finalist">
        <div className="finalist-content">
          <div className="finalist-timer">
            <div className="timer-circle">
              <span className="timer-text">{timeLeft}</span>
            </div>
          </div>

          <div className="finalist-header">
            <h2 className="finalist-title">
              Finalist Question {finalistIndex + 1} of 15
            </h2>
            <div className="finalist-question">
              {currentFinalistQuestion.question_text}
            </div>
            {currentFinalistQuestion.image_url && (
              <div className="finalist-image">
                <img
                  src={currentFinalistQuestion.image_url}
                  alt="Question"
                  className="image-display"
                />
              </div>
            )}
          </div>

          <div className="finalist-options">
            {["A", "B", "C", "D"].map((option) => {
              const optionText =
                currentFinalistQuestion[`option_${option.toLowerCase()}`];

              return (
                <div key={option} className="finalist-option">
                  <span className="option-letter">{option}.</span>
                  <span className="option-text">{optionText}</span>
                </div>
              );
            })}
          </div>

          <div className="finalist-note">
            <p className="note-text">
              Participants mark answers on their sheets
            </p>
          </div>
        </div>

        <style jsx>{`
          .quiz-finalist {
            min-height: 100vh;
            background: linear-gradient(
              135deg,
              var(--primary-blue) 0%,
              #2a4d73 100%
            );
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            color: white;
          }

          .finalist-content {
            max-width: 1000px;
            width: 100%;
          }

          .finalist-timer {
            text-align: center;
            margin-bottom: 2rem;
          }

          .timer-circle {
            width: 4rem;
            height: 4rem;
            background: var(--orange-light);
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border: 3px solid white;
            animation: pulse 1s infinite;
          }

          .timer-text {
            font-size: 1.5rem;
            font-weight: bold;
            color: white;
          }

          .finalist-header {
            text-align: center;
            margin-bottom: 3rem;
          }

          .finalist-title {
            font-size: 1.5rem;
            opacity: 0.8;
            margin-bottom: 1.5rem;
          }

          .finalist-question {
            font-size: 1.5rem;
            line-height: 1.6;
            margin-bottom: 2rem;
            font-weight: 500;
          }

          .finalist-image {
            margin-top: 1.5rem;
          }

          .image-display {
            max-width: 100%;
            max-height: 300px;
            border-radius: 0.5rem;
            border: 2px solid rgba(255, 255, 255, 0.2);
          }

          .finalist-options {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1rem;
            margin-bottom: 3rem;
          }

          .finalist-option {
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: white;
            padding: 1.5rem;
            border-radius: 0.75rem;
            font-size: 1.125rem;
            display: flex;
            align-items: center;
            gap: 1rem;
          }

          .option-letter {
            font-weight: bold;
            font-size: 1.25rem;
            min-width: 2rem;
          }

          .option-text {
            flex: 1;
          }

          .finalist-note {
            text-align: center;
          }

          .note-text {
            font-size: 1.25rem;
            opacity: 0.8;
          }

          @media (max-width: 768px) {
            .finalist-question {
              font-size: 1.25rem;
            }

            .finalist-option {
              padding: 1.25rem;
              font-size: 1rem;
            }
          }
        `}</style>
      </div>
    );
  }

  // Finished Screen
  if (currentView === "finished") {
    return (
      <div className="quiz-finished">
        <div className="finished-content">
          <div className="trophy-icon">��</div>
          <h1 className="finished-title">Quiz Complete!</h1>
          <p className="finished-description">
            Thank you to all participants for an exciting competition. Results
            will be announced shortly by our judges.
          </p>

          <button onClick={resetQuiz} className="restart-btn">
            Start New Quiz
          </button>
        </div>

        <style jsx>{`
          .quiz-finished {
            min-height: 100vh;
            background: linear-gradient(
              135deg,
              var(--primary-blue) 0%,
              #2a4d73 100%
            );
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            color: white;
          }

          .finished-content {
            max-width: 600px;
            text-align: center;
          }

          .trophy-icon {
            font-size: 4rem;
            margin-bottom: 1.5rem;
            color: var(--orange-light);
          }

          .finished-title {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 1.5rem;
          }

          .finished-description {
            font-size: 1.25rem;
            opacity: 0.9;
            line-height: 1.6;
            margin-bottom: 3rem;
          }

          .restart-btn {
            background: var(--orange-light);
            color: white;
            border: none;
            padding: 1rem 2rem;
            border-radius: 0.5rem;
            font-size: 1.125rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .restart-btn:hover {
            background: var(--orange-dark);
            transform: translateY(-2px);
          }

          @media (max-width: 768px) {
            .finished-title {
              font-size: 2rem;
            }

            .finished-description {
              font-size: 1.125rem;
            }
          }
        `}</style>
      </div>
    );
  }

  // Timeout Alert
  return (
    <>
      <CustomAlert
        isOpen={showTimeoutAlert}
        onClose={() => setShowTimeoutAlert(false)}
        title="Time's Up!"
        message="The time has run out for this question. It has been marked as unanswered."
        type="warning"
        confirmText="OK"
      />
    </>
  );
}
