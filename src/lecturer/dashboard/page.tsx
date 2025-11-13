import Link from "next/link"
import Navbar from "@/components/navbar"

export default function LecturerDashboard() {
  // Mock data - replace with actual data fetching
  const modules = [
    { id: 1, name: "Mathematics 101", code: "MATH101", students: 45, tests: 3 },
    { id: 2, name: "Computer Science Fundamentals", code: "CS101", students: 38, tests: 4 },
    { id: 3, name: "Physics for Engineers", code: "PHY201", students: 52, tests: 2 },
  ]

  const recentSubmissions = [
    { id: 1, student: "John Doe", test: "MATH101 - Midterm", submitted: "2 hours ago", status: "pending" },
    { id: 2, student: "Jane Smith", test: "CS101 - Quiz 1", submitted: "5 hours ago", status: "pending" },
    { id: 3, student: "Bob Johnson", test: "PHY201 - Final", submitted: "1 day ago", status: "graded" },
  ]

  return (
    <div className="min-vh-100 bg-light">
      <Navbar role="lecturer" userName="Dr. Sarah Johnson" />

      <div className="container py-5">
        <div className="row mb-4">
          <div className="col">
            <h1 className="display-5 fw-bold">Lecturer Dashboard</h1>
            <p className="text-muted">Manage your modules, tests, and student submissions</p>
          </div>
          <div className="col-auto">
            <Link href="/lecturer/modules/create" className="btn btn-success">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-plus-lg me-2"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"
                />
              </svg>
              Create Module
            </Link>
          </div>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-md-3">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-1">Total Modules</h6>
                    <h2 className="mb-0 fw-bold">{modules.length}</h2>
                  </div>
                  <div className="bg-success bg-opacity-10 rounded p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="currentColor"
                      className="bi bi-book text-success"
                      viewBox="0 0 16 16"
                    >
                      <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-1">Total Students</h6>
                    <h2 className="mb-0 fw-bold">{modules.reduce((acc, m) => acc + m.students, 0)}</h2>
                  </div>
                  <div className="bg-primary bg-opacity-10 rounded p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="currentColor"
                      className="bi bi-people text-primary"
                      viewBox="0 0 16 16"
                    >
                      <path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4q0 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-1">Total Tests</h6>
                    <h2 className="mb-0 fw-bold">{modules.reduce((acc, m) => acc + m.tests, 0)}</h2>
                  </div>
                  <div className="bg-info bg-opacity-10 rounded p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="currentColor"
                      className="bi bi-file-text text-info"
                      viewBox="0 0 16 16"
                    >
                      <path d="M5 4a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1zm-.5 2.5A.5.5 0 0 1 5 6h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5M5 8a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1z" />
                      <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm10-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-1">Pending Grading</h6>
                    <h2 className="mb-0 fw-bold">{recentSubmissions.filter((s) => s.status === "pending").length}</h2>
                  </div>
                  <div className="bg-warning bg-opacity-10 rounded p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="currentColor"
                      className="bi bi-clock text-warning"
                      viewBox="0 0 16 16"
                    >
                      <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                      <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <h3 className="mb-4">Your Modules</h3>
            <div className="row g-4">
              {modules.map((module) => (
                <div key={module.id} className="col-md-6">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <span className="badge bg-success">{module.code}</span>
                        <div className="dropdown">
                          <button
                            className="btn btn-sm btn-light"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              fill="currentColor"
                              className="bi bi-three-dots-vertical"
                              viewBox="0 0 16 16"
                            >
                              <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
                            </svg>
                          </button>
                          <ul className="dropdown-menu">
                            <li>
                              <Link className="dropdown-item" href={`/lecturer/modules/${module.id}/edit`}>
                                Edit Module
                              </Link>
                            </li>
                            <li>
                              <Link className="dropdown-item" href={`/lecturer/modules/${module.id}/tests/create`}>
                                Create Test
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <h5 className="card-title mb-3">{module.name}</h5>
                      <div className="d-flex justify-content-between text-muted mb-3">
                        <small>{module.students} Students</small>
                        <small>{module.tests} Tests</small>
                      </div>
                      <div className="d-flex gap-2">
                        <Link href={`/lecturer/modules/${module.id}`} className="btn btn-success btn-sm flex-grow-1">
                          Manage
                        </Link>
                        <Link href={`/lecturer/submissions/${module.id}`} className="btn btn-outline-success btn-sm">
                          Submissions
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-4">
            <h3 className="mb-4">Recent Submissions</h3>
            <div className="card border-0 shadow-sm">
              <div className="list-group list-group-flush">
                {recentSubmissions.map((submission) => (
                  <div key={submission.id} className="list-group-item">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h6 className="mb-0">{submission.student}</h6>
                      {submission.status === "pending" ? (
                        <span className="badge bg-warning text-dark">Pending</span>
                      ) : (
                        <span className="badge bg-success">Graded</span>
                      )}
                    </div>
                    <p className="mb-1 small text-muted">{submission.test}</p>
                    <small className="text-muted">{submission.submitted}</small>
                    {submission.status === "pending" && (
                      <div className="mt-2">
                        <Link href={`/lecturer/grade/${submission.id}`} className="btn btn-sm btn-success">
                          Grade Now
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
