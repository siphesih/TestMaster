import Link from "next/link"
import Navbar from "@/components/navbar"

export default function ModuleResults({ params }: { params: { moduleId: string } }) {
  // Mock data - replace with actual data fetching
  const module = {
    id: params.moduleId,
    name: "Mathematics 101",
    code: "MATH101",
  }

  const results = [
    { id: 1, testTitle: "Midterm Test 1", date: "2024-01-15", score: 85, total: 100, status: "graded" },
    { id: 2, testTitle: "Quiz 1: Derivatives", date: "2024-01-22", score: 90, total: 100, status: "graded" },
    { id: 3, testTitle: "Assignment 1", date: "2024-01-29", score: null, total: 100, status: "pending" },
  ]

  return (
    <div className="min-vh-100 bg-light">
      <Navbar role="student" userName="John Doe" />

      <div className="container py-5">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link href="/student/dashboard">Dashboard</Link>
            </li>
            <li className="breadcrumb-item">
              <Link href={`/student/module/${params.moduleId}`}>{module.code}</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Results
            </li>
          </ol>
        </nav>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="fw-bold mb-2">{module.name} - Results</h2>
            <p className="text-muted mb-0">View your test results and feedback</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Test Name</th>
                    <th>Date</th>
                    <th>Score</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result) => (
                    <tr key={result.id}>
                      <td className="fw-semibold">{result.testTitle}</td>
                      <td>{new Date(result.date).toLocaleDateString()}</td>
                      <td>
                        {result.score !== null ? (
                          <span
                            className={`badge ${result.score >= 70 ? "bg-success" : result.score >= 50 ? "bg-warning" : "bg-danger"}`}
                          >
                            {result.score}/{result.total}
                          </span>
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </td>
                      <td>
                        {result.status === "graded" ? (
                          <span className="badge bg-success">Graded</span>
                        ) : (
                          <span className="badge bg-warning text-dark">Pending</span>
                        )}
                      </td>
                      <td>
                        {result.status === "graded" ? (
                          <Link
                            href={`/student/results/${params.moduleId}/${result.id}`}
                            className="btn btn-sm btn-primary"
                          >
                            View Details
                          </Link>
                        ) : (
                          <button className="btn btn-sm btn-secondary" disabled>
                            Not Available
                          </button>
                        )}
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
