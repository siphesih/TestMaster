"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Link from "next/link"

interface Question {
  id: number
  type: "mcq" | "written"
  question: string
  options?: string[]
  correctAnswer?: string
  points: number
}

export default function CreateTest({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [testData, setTestData] = useState({
    title: "",
    duration: "",
    instructions: "",
  })

  const [questions, setQuestions] = useState<Question[]>([
    { id: 1, type: "mcq", question: "", options: ["", "", "", ""], correctAnswer: "", points: 1 },
  ])

  const addQuestion = (type: "mcq" | "written") => {
    const newQuestion: Question = {
      id: questions.length + 1,
      type,
      question: "",
      points: 1,
      ...(type === "mcq" && { options: ["", "", "", ""], correctAnswer: "" }),
    }
    setQuestions([...questions, newQuestion])
  }

  const updateQuestion = (id: number, field: string, value: any) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, [field]: value } : q)))
  }

  const removeQuestion = (id: number) => {
    setQuestions(questions.filter((q) => q.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Test data:", { testData, questions })
    router.push(`/lecturer/modules/${params.id}`)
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
              <Link href={`/lecturer/modules/${params.id}`}>Module</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Create Test
            </li>
          </ol>
        </nav>

        <div className="row">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body p-4">
                <h2 className="fw-bold mb-4">Create New Test</h2>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="title" className="form-label">
                      Test Title
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="title"
                      placeholder="e.g., Midterm Exam"
                      value={testData.title}
                      onChange={(e) => setTestData({ ...testData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="duration" className="form-label">
                      Duration (minutes)
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="duration"
                      placeholder="e.g., 60"
                      value={testData.duration}
                      onChange={(e) => setTestData({ ...testData, duration: e.target.value })}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="instructions" className="form-label">
                      Instructions
                    </label>
                    <textarea
                      className="form-control"
                      id="instructions"
                      rows={3}
                      placeholder="Provide instructions for students"
                      value={testData.instructions}
                      onChange={(e) => setTestData({ ...testData, instructions: e.target.value })}
                    ></textarea>
                  </div>

                  <hr className="my-4" />

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4>Questions</h4>
                    <div className="btn-group">
                      <button type="button" className="btn btn-success btn-sm" onClick={() => addQuestion("mcq")}>
                        + MCQ
                      </button>
                      <button type="button" className="btn btn-success btn-sm" onClick={() => addQuestion("written")}>
                        + Written
                      </button>
                    </div>
                  </div>

                  {questions.map((question, index) => (
                    <div key={question.id} className="card mb-3">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <span className="badge bg-success">Question {index + 1}</span>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => removeQuestion(question.id)}
                          >
                            Remove
                          </button>
                        </div>

                        <div className="mb-3">
                          <label className="form-label">Question</label>
                          <textarea
                            className="form-control"
                            rows={2}
                            value={question.question}
                            onChange={(e) => updateQuestion(question.id, "question", e.target.value)}
                            required
                          ></textarea>
                        </div>

                        {question.type === "mcq" && question.options && (
                          <>
                            <label className="form-label">Options</label>
                            {question.options.map((option, optIndex) => (
                              <div key={optIndex} className="input-group mb-2">
                                <span className="input-group-text">{String.fromCharCode(65 + optIndex)}</span>
                                <input
                                  type="text"
                                  className="form-control"
                                  value={option}
                                  onChange={(e) => {
                                    const newOptions = [...question.options!]
                                    newOptions[optIndex] = e.target.value
                                    updateQuestion(question.id, "options", newOptions)
                                  }}
                                  required
                                />
                              </div>
                            ))}
                            <div className="mb-3">
                              <label className="form-label">Correct Answer</label>
                              <select
                                className="form-select"
                                value={question.correctAnswer}
                                onChange={(e) => updateQuestion(question.id, "correctAnswer", e.target.value)}
                                required
                              >
                                <option value="">Select correct answer</option>
                                {question.options.map((option, optIndex) => (
                                  <option key={optIndex} value={option}>
                                    {String.fromCharCode(65 + optIndex)} - {option}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </>
                        )}

                        <div className="mb-0">
                          <label className="form-label">Points</label>
                          <input
                            type="number"
                            className="form-control"
                            style={{ width: "100px" }}
                            value={question.points}
                            onChange={(e) => updateQuestion(question.id, "points", Number.parseInt(e.target.value))}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="d-flex gap-3 mt-4">
                    <button type="submit" className="btn btn-success px-4">
                      Create Test
                    </button>
                    <Link href={`/lecturer/modules/${params.id}`} className="btn btn-outline-secondary px-4">
                      Cancel
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm sticky-top" style={{ top: "20px" }}>
              <div className="card-body">
                <h6 className="mb-3">Test Summary</h6>
                <div className="mb-3">
                  <small className="text-muted">Total Questions</small>
                  <h4 className="mb-0">{questions.length}</h4>
                </div>
                <div className="mb-3">
                  <small className="text-muted">Total Points</small>
                  <h4 className="mb-0">{questions.reduce((acc, q) => acc + q.points, 0)}</h4>
                </div>
                <div className="mb-3">
                  <small className="text-muted">MCQ Questions</small>
                  <h4 className="mb-0">{questions.filter((q) => q.type === "mcq").length}</h4>
                </div>
                <div>
                  <small className="text-muted">Written Questions</small>
                  <h4 className="mb-0">{questions.filter((q) => q.type === "written").length}</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
