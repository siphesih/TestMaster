"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/navbar";

export default function TakeTest({ params }) {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(3600); // 60 minutes in seconds

  // Mock data - replace with actual data fetching
  const test = {
    id: params.id,
    title: "Final Exam",
    module: "Mathematics 101",
    duration: 60,
    questions: [
      {
        id: 1,
        type: "mcq",
        question: "What is the derivative of x²?",
        options: ["x", "2x", "x²", "2x²"],
      },
      {
        id: 2,
        type: "mcq",
        question: "What is the integral of 2x?",
        options: ["x", "x²", "2x²", "x² + C"],
      },
      {
        id: 3,
        type: "written",
        question: "Explain the fundamental theorem of calculus in your own words.",
      },
    ],
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmit = () => {
    if (confirm("Are you sure you want to submit your test?")) {
      console.log("Submitted answers:", answers);
      router.push("/student/dashboard");
    }
  };

  const question = test.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / test.questions.length) * 100;

  return (
    <div className="min-vh-100 bg-light">
      <Navbar role="student" userName="John Doe" />

      <div className="container py-4">
        {/* Test Header */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h5 className="mb-1">{test.title}</h5>
                <p className="text-muted mb-0">{test.module}</p>
              </div>
              <div className="text-end">
                <div className="badge bg-danger fs-6 px-3 py-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-clock me-2"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                    <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                  </svg>
                  {Math.floor(timeRemaining / 60)}:
                  {(timeRemaining % 60).toString().padStart(2, "0")}
                </div>
              </div>
            </div>

            <div className="progress mt-3" style={{ height: "8px" }}>
              <div
                className="progress-bar bg-primary"
                role="progressbar"
                style={{ width: `${progress}%` }}
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              ></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="row">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <div className="mb-4">
                  <span className="badge bg-primary mb-3">
                    Question {currentQuestion + 1} of {test.questions.length}
                  </span>
                  <h4 className="mb-4">{question.question}</h4>
                </div>

                {question.type === "mcq" && question.options && (
                  <div className="d-grid gap-3">
                    {question.options.map((option, index) => (
                      <div key={index} className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name={`question-${question.id}`}
                          id={`option-${index}`}
                          checked={answers[question.id] === option}
                          onChange={() =>
                            handleAnswerChange(question.id, option)
                          }
                        />
                        <label
                          className="form-check-label w-100"
                          htmlFor={`option-${index}`}
                        >
                          <div className="card border">
                            <div className="card-body py-3">{option}</div>
                          </div>
                        </label>
                      </div>
                    ))}
                  </div>
                )}

                {question.type === "written" && (
                  <div>
                    <textarea
                      className="form-control"
                      rows="8"
                      placeholder="Type your answer here..."
                      value={answers[question.id] || ""}
                      onChange={(e) =>
                        handleAnswerChange(question.id, e.target.value)
                      }
                    ></textarea>
                  </div>
                )}

                <div className="d-flex justify-content-between mt-4">
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      setCurrentQuestion(Math.max(0, currentQuestion - 1))
                    }
                    disabled={currentQuestion === 0}
                  >
                    Previous
                  </button>
                  {currentQuestion < test.questions.length - 1 ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => setCurrentQuestion(currentQuestion + 1)}
                    >
                      Next
                    </button>
                  ) : (
                    <button className="btn btn-success" onClick={handleSubmit}>
                      Submit Test
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Navigator */}
          <div className="col-lg-4">
            <div
              className="card border-0 shadow-sm sticky-top"
              style={{ top: "20px" }}
            >
              <div className="card-body">
                <h6 className="mb-3">Question Navigator</h6>
                <div
                  className="d-grid gap-2"
                  style={{
                    gridTemplateColumns: "repeat(5, 1fr)",
                    display: "grid",
                  }}
                >
                  {test.questions.map((q, index) => (
                    <button
                      key={q.id}
                      className={`btn btn-sm ${
                        index === currentQuestion
                          ? "btn-primary"
                          : answers[q.id]
                          ? "btn-success"
                          : "btn-outline-secondary"
                      }`}
                      onClick={() => setCurrentQuestion(index)}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
                <hr />
                <div className="small">
                  <div className="d-flex align-items-center mb-2">
                    <span
                      className="badge bg-success me-2"
                      style={{ width: "20px", height: "20px" }}
                    ></span>
                    <span>Answered</span>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <span
                      className="badge bg-primary me-2"
                      style={{ width: "20px", height: "20px" }}
                    ></span>
                    <span>Current</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span
                      className="badge bg-outline-secondary me-2"
                      style={{
                        width: "20px",
                        height: "20px",
                        border: "1px solid #dee2e6",
                      }}
                    ></span>
                    <span>Not Answered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
