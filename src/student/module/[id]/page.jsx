import { Link, useParams } from "react-router-dom";

export default function ModuleTests() {
  const { id } = useParams();

  const module = {
    id,
    name: "Mathematics 101",
    code: "MATH101",
    description: "Introduction to calculus and linear algebra",
  };

  const tests = [
    { id: 1, title: "Midterm Test 1", duration: 60, questions: 20, status: "completed", score: 85 },
    { id: 2, title: "Quiz 1: Derivatives", duration: 30, questions: 10, status: "completed", score: 90 },
    { id: 3, title: "Final Exam", duration: 120, questions: 50, status: "available", score: null },
  ];

  const completedTests = tests.filter(test => test.status === "completed");
  const availableTests = tests.filter(test => test.status === "available");

  return (
    <div className="min-vh-100 bg-light">
      <div className="container py-5">
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/dashboard" className="text-dark">Dashboard</Link>
            </li>
            <li className="breadcrumb-item active text-dark" aria-current="page">
              {module.code}
            </li>
          </ol>
        </nav>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <span className="badge bg-dark text-white mb-2">{module.code}</span>
            <h2 className="fw-bold mb-2 text-dark">{module.name}</h2>
            <p className="text-dark mb-0">{module.description}</p>
          </div>
        </div>

        {/* Available Tests Section */}
        {availableTests.length > 0 && (
          <>
            <h3 className="mb-4 text-dark">Available Tests</h3>
            <div className="row g-4 mb-5">
              {availableTests.map(test => (
                <div key={test.id} className="col-md-6 col-lg-4">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <h5 className="card-title mb-0 text-dark">{test.title}</h5>
                        <span className="badge bg-light text-dark border border-dark">Available</span>
                      </div>

                      <div className="mb-3">
                        <div className="d-flex align-items-center text-dark mb-2">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-clock me-2" viewBox="0 0 16 16">
                            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                          </svg>
                          <small>{test.duration} minutes</small>
                        </div>
                        <div className="d-flex align-items-center text-dark">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-question-circle me-2" viewBox="0 0 16 16">
                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                            <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286m1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94" />
                          </svg>
                          <small>{test.questions} questions</small>
                        </div>
                      </div>

                      <Link to={`/student/test/${test.id}`} className="btn btn-dark w-100">
                        Start Test
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Completed Tests Section */}
        {completedTests.length > 0 && (
          <>
            <h3 className="mb-4 text-dark">Completed Tests</h3>
            <div className="row g-4">
              {completedTests.map(test => (
                <div key={test.id} className="col-md-6 col-lg-4">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <h5 className="card-title mb-0 text-dark">{test.title}</h5>
                        <span className="badge bg-success">Completed</span>
                      </div>

                      <div className="mb-3">
                        <div className="d-flex align-items-center text-dark mb-2">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-clock me-2" viewBox="0 0 16 16">
                            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                          </svg>
                          <small>{test.duration} minutes</small>
                        </div>
                        <div className="d-flex align-items-center text-dark">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-question-circle me-2" viewBox="0 0 16 16">
                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                            <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286m1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94" />
                          </svg>
                          <small>{test.questions} questions</small>
                        </div>
                      </div>

                      <div className="alert alert-success mb-3" role="alert">
                        <strong>Score: {test.score}%</strong>
                      </div>

                      <Link to={`/student/results/${module.id}/${test.id}`} className="btn btn-outline-dark w-100">
                        View Results
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
}
