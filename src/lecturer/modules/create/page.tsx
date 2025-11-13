"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import Link from "next/link"

export default function CreateModule() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
    credits: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Module data:", formData)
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
            <li className="breadcrumb-item active" aria-current="page">
              Create Module
            </li>
          </ol>
        </nav>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-5">
                <h2 className="fw-bold mb-4">Create New Module</h2>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label htmlFor="name" className="form-label">
                      Module Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      placeholder="e.g., Mathematics 101"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="code" className="form-label">
                      Module Code
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="code"
                      placeholder="e.g., MATH101"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="description" className="form-label">
                      Description
                    </label>
                    <textarea
                      className="form-control"
                      id="description"
                      rows={4}
                      placeholder="Describe the module content and objectives"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                    ></textarea>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="credits" className="form-label">
                      Credits
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      id="credits"
                      placeholder="e.g., 3"
                      value={formData.credits}
                      onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
                      required
                    />
                  </div>

                  <div className="d-flex gap-3">
                    <button type="submit" className="btn btn-success px-4">
                      Create Module
                    </button>
                    <Link href="/lecturer/dashboard" className="btn btn-outline-secondary px-4">
                      Cancel
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
