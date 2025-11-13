import Link from "next/link"
import Navbar from "@/components/navbar"

export default function PendingApprovals() {
  // Mock data - replace with actual data fetching
  const pendingUsers = [
    {
      id: 1,
      name: "Dr. Michael Chen",
      email: "mchen@example.com",
      role: "lecturer",
      requested: "2024-01-28",
      department: "Computer Science",
    },
    {
      id: 2,
      name: "Alice Williams",
      email: "alice@example.com",
      role: "student",
      requested: "2024-01-27",
      studentId: "S12350",
    },
    {
      id: 3,
      name: "Dr. Robert Taylor",
      email: "rtaylor@example.com",
      role: "lecturer",
      requested: "2024-01-26",
      department: "Mathematics",
    },
  ]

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
              Pending Approvals
            </li>
          </ol>
        </nav>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="fw-bold mb-2">Pending Approvals</h2>
            <p className="text-muted mb-0">Review and approve user registration requests</p>
          </div>
        </div>

        <div className="row g-4">
          {pendingUsers.map((user) => (
            <div key={user.id} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span
                      className={`badge bg-${user.role === "lecturer" ? "success" : "primary"}`}
                      style={{ textTransform: "capitalize" }}
                    >
                      {user.role}
                    </span>
                    <span className="badge bg-warning text-dark">Pending</span>
                  </div>
                  <h5 className="card-title mb-3">{user.name}</h5>
                  <div className="mb-3">
                    <small className="text-muted d-block mb-1">Email</small>
                    <p className="mb-2 small">{user.email}</p>
                    {user.role === "lecturer" && user.department && (
                      <>
                        <small className="text-muted d-block mb-1">Department</small>
                        <p className="mb-0 small">{user.department}</p>
                      </>
                    )}
                    {user.role === "student" && user.studentId && (
                      <>
                        <small className="text-muted d-block mb-1">Student ID</small>
                        <p className="mb-0 small">{user.studentId}</p>
                      </>
                    )}
                  </div>
                  <small className="text-muted d-block mb-3">
                    Requested: {new Date(user.requested).toLocaleDateString()}
                  </small>
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm flex-grow-1">Approve</button>
                    <button className="btn btn-outline-danger btn-sm">Reject</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {pendingUsers.length === 0 && (
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center py-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                fill="currentColor"
                className="bi bi-check-circle text-success mb-3"
                viewBox="0 0 16 16"
              >
                <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                <path d="m10.97 4.97-.02.022-3.473 4.425-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05" />
              </svg>
              <h5>No Pending Approvals</h5>
              <p className="text-muted mb-0">All user requests have been processed</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
