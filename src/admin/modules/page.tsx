import Link from "next/link"
import Navbar from "@/components/navbar"

export default function ManageModules() {
  // Mock data - replace with actual data fetching
  const modules = [
    {
      id: 1,
      name: "Mathematics 101",
      code: "MATH101",
      lecturer: "Dr. Sarah Johnson",
      students: 45,
      tests: 3,
      status: "active",
    },
    {
      id: 2,
      name: "Computer Science Fundamentals",
      code: "CS101",
      lecturer: "Dr. John Smith",
      students: 38,
      tests: 4,
      status: "active",
    },
    {
      id: 3,
      name: "Physics for Engineers",
      code: "PHY201",
      lecturer: "Dr. Sarah Johnson",
      students: 52,
      tests: 2,
      status: "active",
    },
    {
      id: 4,
      name: "English Literature",
      code: "ENG102",
      lecturer: "Dr. Emily Brown",
      students: 30,
      tests: 3,
      status: "inactive",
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
              Manage Modules
            </li>
          </ol>
        </nav>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="fw-bold mb-2">Module Management</h2>
            <p className="text-muted mb-0">Manage all modules and their assignments</p>
          </div>
        </div>

        <div className="row g-4">
          {modules.map((module) => (
            <div key={module.id} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span className="badge bg-danger">{module.code}</span>
                    <span
                      className={`badge bg-${module.status === "active" ? "success" : "secondary"}`}
                      style={{ textTransform: "capitalize" }}
                    >
                      {module.status}
                    </span>
                  </div>
                  <h5 className="card-title mb-3">{module.name}</h5>
                  <div className="mb-3">
                    <small className="text-muted d-block mb-1">Lecturer</small>
                    <p className="mb-0">{module.lecturer}</p>
                  </div>
                  <div className="d-flex justify-content-between text-muted mb-3">
                    <small>{module.students} Students</small>
                    <small>{module.tests} Tests</small>
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-danger btn-sm flex-grow-1">Edit</button>
                    <button className="btn btn-outline-danger btn-sm">
                      {module.status === "active" ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
