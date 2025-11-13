import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StudentLogin from "../student/login/StudentLogin";
import Navbar from "./navbar";
import Dashboard from "../student/dashboard/page";
import Module from "../student/module/[id]/page";

function Navigation() {
  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar">
        <Navbar />
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<StudentLogin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/module/:id" element={<Module />} />
      </Routes>
    </Router>
  );
}

export default Navigation;
