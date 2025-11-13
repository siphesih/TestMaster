import Link from "next/link"
import Navbar from "@/components/navbar"

export default function ViewSubmissions({ params }: { params: { moduleId: string } }) {
  // Mock data - replace with actual data fetching
  const module = {
    id: params.moduleId,
    name: "Mathematics 101",
    code: "MATH101",
  }

  const submissions = [
    {
      id: 1,
      student: "John Doe",
      studentId: "S12345",
      test: "Midterm Test 1",
      submitted: "2024-01-15 14:30",
      status: "pending",
      score: null,
    },
    {
      id: 2,
      student: "Jane Smith",
      studentId: "S12346",
      test: "Midterm Test 1",
      submitted: "2024-01-15 15:45",
      status: "graded",
      score: 85,
    },
    {
      id: 3,
      student: "Bob Johnson",
      studentId: "S12347",
      test: "Quiz 1: Derivatives",
      submitted: "2024-01-16 10:20",
      status: "pending",
      score: null,
    },
  ]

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
              Submissions
            </li>
          </ol>
        </nav>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="fw-bold mb-2">{module.name} - Submissions</h2>
            <p className="text-muted mb-0">Review and grade student submissions</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Student</th>
                    <th>Student ID</th>
                    <th>Test</th>
                    <th>Submitted</th>
                    <th>Status</th>
                    <th>Score</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((submission) => (
                    <tr key={submission.id}>
                      <td className="fw-semibold">{submission.student}</td>
                      <td>{submission.studentId}</td>
                      <td>{submission.test}</td>
                      <td>{new Date(submission.submitted).toLocaleString()}</td>
                      <td>
                        {submission.status === "pending" ? (
                          <span className="badge bg-warning text-dark">Pending</span>
                        ) : (
                          <span className="badge bg-success">Graded</span>
                        )}
                      </td>
                      <td>
                        {submission.score !== null ? (
                          <span className="fw-bold">{submission.score}%</span>
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </td>
                      <td>
                        {submission.status === "pending" ? (
                          <Link href={`/lecturer/grade/${submission.id}`} className="btn btn-sm btn-success">
                            Grade
                          </Link>
                        ) : (
                          <Link href={`/lecturer/grade/${submission.id}`} className="btn btn-sm btn-outline-success">
                            Review
                          </Link>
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
