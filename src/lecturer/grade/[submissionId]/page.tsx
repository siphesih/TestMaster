"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Link from "next/link"

export default function GradeSubmission({ params }: { params: { submissionId: string } }) {
  const router = useRouter()

  // Mock data - replace with actual data fetching
  const submission = {
    id: params.submissionId,
    student: "John Doe",
    studentId: "S12345",
    test: "Midterm Test 1",
    module: "Mathematics 101",
    submitted: "2024-01-15 14:30",
    answers: [
      { questionId: 1, type: "mcq", question: "What is the derivative of x²?", answer: "2x", correct: true },
      {
        questionId: 2,
        type: "written",
        question: "Explain the fundamental theorem of calculus.",
        answer:
          "The fundamental theorem of calculus connects differentiation and integration. It states that integration is the reverse process of differentiation.",
      },
    ],
  }

  const [grades, setGrades] = useState<Record<number, { score: number; feedback: string }>>({})

  const handleGradeChange = (questionId: number, field: "score" | "feedback", value: string | number) => {
    setGrades({
      ...grades,
      [questionId]: {
        ...grades[questionId],
        [field]: value,
      },
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Grades:", grades)
    router.push("/lecturer/dashboard")
  }

  return (
    <div className="min-vh-100 bg-light">
      <Navbar role="lecturer" userName="Dr. Sarah Johnson" />

      <div className="container py-5">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link href="/lecturer/dashboard">Dashboard</Link>
            </li>
            <li className="breadcrumb-item">
              <Link href="/lecturer/submissions/1">Submissions</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Grade
            </li>
          </ol>
        </nav>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="row">
              <div className="col-md-8">
                <h2 className="fw-bold mb-2">{submission.test}</h2>
                <p className="text-muted mb-0">{submission.module}</p>
              </div>
              <div className="col-md-4 text-md-end">
                <h6 className="text-muted mb-1">Student</h6>
                <h5 className="mb-0">{submission.student}</h5>
                <small className="text-muted">{submission.studentId}</small>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {submission.answers.map((answer, index) => (
            <div key={answer.questionId} className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <span className="badge bg-success">Question {index + 1}</span>
                  {answer.type === "mcq" && (
                    <span className={`badge ${answer.correct ? "bg-success" : "bg-danger"}`}>
                      {answer.correct ? "Correct" : "Incorrect"}
                    </span>
                  )}
                </div>

                <h5 className="mb-3">{answer.question}</h5>

                <div className="alert alert-light mb-3">
                  <strong>Student Answer:</strong>
                  <p className="mb-0 mt-2">{answer.answer}</p>
                </div>

                {answer.type === "written" && (
                  <>
                    <div className="mb-3">
                      <label className="form-label">Score (out of 10)</label>
                      <input
                        type="number"
                        className="form-control"
                        style={{ width: "150px" }}
                        min="0"
                        max="10"
                        value={grades[answer.questionId]?.score || ""}
                        onChange={(e) => handleGradeChange(answer.questionId, "score", Number.parseInt(e.target.value))}
                        required
                      />
                    </div>

                    <div className="mb-0">
                      <label className="form-label">Feedback</label>
                      <textarea
                        className="form-control"
                        rows={3}
                        placeholder="Provide feedback for the student"
                        value={grades[answer.questionId]?.feedback || ""}
                        onChange={(e) => handleGradeChange(answer.questionId, "feedback", e.target.value)}
                      ></textarea>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}

          <div className="d-flex gap-3">
            <button type="submit" className="btn btn-success px-4">
              Submit Grades
            </button>
            <Link href="/lecturer/dashboard" className="btn btn-outline-secondary px-4">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
