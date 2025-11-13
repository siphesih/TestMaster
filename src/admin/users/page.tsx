"use client"

import { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"

export default function ManageUsers() {
  const [filter, setFilter] = useState("all")

  // Mock data - replace with actual data fetching
  const users = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "student", status: "active", joined: "2024-01-15" },
    {
      id: 2,
      name: "Dr. Sarah Johnson",
      email: "sarah@example.com",
      role: "lecturer",
      status: "active",
      joined: "2024-01-10",
    },
    { id: 3, name: "Jane Smith", email: "jane@example.com", role: "student", status: "active", joined: "2024-01-20" },
    {
      id: 4,
      name: "Dr. John Smith",
      email: "jsmith@example.com",
      role: "lecturer",
      status: "pending",
      joined: "2024-01-25",
    },
    {
      id: 5,
      name: "Bob Johnson",
      email: "bob@example.com",
      role: "student",
      status: "inactive",
      joined: "2024-01-12",
    },
  ]

  const filteredUsers = filter === "all" ? users : users.filter((u) => u.role === filter)

  return (
    <div className="min-vh-100 bg-light">
      <Navbar role="admin" userName="Admin" />

      <div className="container py-5">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link href="/admin/dashboard">Dashboard</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Manage Users
            </li>
          </ol>
        </nav>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h2 className="fw-bold mb-2">User Management</h2>
                <p className="text-muted mb-0">Manage all system users and their permissions</p>
              </div>
              <div className="col-md-6 text-md-end">
                <div className="btn-group" role="group">
                  <button
                    type="button"
                    className={`btn ${filter === "all" ? "btn-danger" : "btn-outline-danger"}`}
                    onClick={() => setFilter("all")}
                  >
                    All Users
                  </button>
                  <button
                    type="button"
                    className={`btn ${filter === "student" ? "btn-danger" : "btn-outline-danger"}`}
                    onClick={() => setFilter("student")}
                  >
                    Students
                  </button>
                  <button
                    type="button"
                    className={`btn ${filter === "lecturer" ? "btn-danger" : "btn-outline-danger"}`}
                    onClick={() => setFilter("lecturer")}
                  >
                    Lecturers
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td className="fw-semibold">{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span
                          className={`badge bg-${user.role === "lecturer" ? "success" : "primary"}`}
                          style={{ textTransform: "capitalize" }}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`badge bg-${user.status === "active" ? "success" : user.status === "pending" ? "warning" : "secondary"}`}
                          style={{ textTransform: "capitalize" }}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td>{new Date(user.joined).toLocaleDateString()}</td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          {user.status === "pending" && <button className="btn btn-success">Approve</button>}
                          <button className="btn btn-outline-danger">Edit</button>
                          <button className="btn btn-outline-danger">
                            {user.status === "active" ? "Deactivate" : "Activate"}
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
      </div>
    </div>
  )
}
