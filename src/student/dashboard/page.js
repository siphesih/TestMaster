import { Link } from "react-router-dom";

export default function StudentDashboard() {
  // Mock data - replace with actual data fetching
  const modules = [
    { id: 1, name: "Mathematics 101", code: "MATH101", tests: 3, completed: 2 },
    { id: 2, name: "Computer Science Fundamentals", code: "CS101", tests: 4, completed: 3 },
    { id: 3, name: "Physics for Engineers", code: "PHY201", tests: 2, completed: 1 },
    { id: 4, name: "English Literature", code: "ENG102", tests: 3, completed: 0 },
  ];

  return (
    <div className="min-vh-100 bg-light">
      <div className="container-fluid py-5">
        <div className="row">
          <div className="col-lg-9">
            <div className="row mb-4">
              {/* You can add header content here if needed */}
            </div>

            <div className="row">
              <div className="col">
                <h3 className="mb-4 text-black">Your Modules</h3>
                <div className="row g-4">
                  {modules.map((module) => (
                    <div key={module.id} className="col-12 col-md-6 col-xl-4">
                      <div className="card h-100 border border-dark shadow-sm">
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <span className="badge bg-black text-white">{module.code}</span>
                            <span className="badge bg-light text-dark border border-dark">
                              {module.completed}/{module.tests} Tests
                            </span>
                          </div>
                          <h5 className="card-title mb-3 text-black">{module.name}</h5>
                          <div
                            className="progress mb-3 bg-light border border-secondary"
                            style={{ height: "8px" }}
                          >
                            <div
                              className="progress-bar bg-dark"
                              role="progressbar"
                              style={{ width: `${(module.completed / module.tests) * 100}%` }}
                              aria-valuenow={(module.completed / module.tests) * 100}
                              aria-valuemin={0}
                              aria-valuemax={100}
                            ></div>
                          </div>
                          <div className="d-flex gap-2">
                            <Link
                                to={`/module/${module.id}`}
                                   className="btn btn-dark btn-sm flex-grow-1" 
                            >
                                 View Tests
                            </Link>
                            <Link
                                  to={`/module/${module.id}`}
                            className="btn btn-outline-dark btn-sm"
                            >
                               Results
                            </Link>

                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-3">
            <div className="position-sticky" style={{ top: "20px" }}>
              <h4 className="mb-4 text-black">Statistics</h4>

              <div className="card border border-dark shadow-sm mb-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="text-secondary mb-1">Total Modules</h6>
                      <h2 className="mb-0 fw-bold text-black">{modules.length}</h2>
                    </div>
                    <div className="bg-light border border-dark rounded p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="currentColor"
                        className="bi bi-book text-dark"
                        viewBox="0 0 16 16"
                      >
                        <path d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card border border-dark shadow-sm mb-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="text-secondary mb-1">Tests Available</h6>
                      <h2 className="mb-0 fw-bold text-black">
                        {modules.reduce((acc, m) => acc + m.tests, 0)}
                      </h2>
                    </div>
                    <div className="bg-light border border-dark rounded p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="currentColor"
                        className="bi bi-file-text text-dark"
                        viewBox="0 0 16 16"
                      >
                        <path d="M5 4a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1zm-.5 2.5A.5.5 0 0 1 5 6h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5M5 8a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1z" />
                        <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm10-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card border border-dark shadow-sm mb-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="text-secondary mb-1">Completed</h6>
                      <h2 className="mb-0 fw-bold text-black">
                        {modules.reduce((acc, m) => acc + m.completed, 0)}
                      </h2>
                    </div>
                    <div className="bg-light border border-dark rounded p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="currentColor"
                        className="bi bi-check-circle text-dark"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                        <path d="m10.97 4.97-.02.022-3.473 4.425-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card border border-dark shadow-sm mb-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="text-secondary mb-1">Pending</h6>
                      <h2 className="mb-0 fw-bold text-black">
                        {modules.reduce((acc, m) => acc + (m.tests - m.completed), 0)}
                      </h2>
                    </div>
                    <div className="bg-light border border-dark rounded p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="currentColor"
                        className="bi bi-clock text-dark"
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
        </div>
      </div>
    </div>
  );
}