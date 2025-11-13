"use client";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ use Link for navigation
import "./StudentLogin.css";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // simulate login delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Login attempt:", { email, password });
    setIsLoading(false);
    navigate("/dashboard"); // redirect after login
  };

  return (
    <div
      className="card neon-glow-pink"
      style={{ maxWidth: "400px", margin: "50px auto", padding: "2rem" }}
    >
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>

        <h1 className="neon-text-pink" style={{ fontSize: "1.6rem", marginBottom: "0.3rem" }}>
          Student Portal
        </h1>
        <p style={{ color: "var(--muted-foreground)", fontSize: "0.9rem" }}>
          Sign in to access your account
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group" style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="email"
            style={{ display: "block", fontWeight: "bold", marginBottom: "0.3rem" }}
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="student@university.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group" style={{ marginBottom: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
            <label htmlFor="password" style={{ fontWeight: "bold" }}>
              Password
            </label>

            {/* ✅ replaced <a href="#"> with <Link> */}
            <Link
              to="/forgot-password"
              style={{
                fontSize: "0.8rem",
                color: "var(--accent)",
                textDecoration: "none",
              }}
            >
              Forgot password?
            </Link>
          </div>

          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "1rem",
          }}
        >
          <input type="checkbox" id="remember" />
          <label htmlFor="remember" style={{ fontSize: "0.85rem" }}>
            Remember me
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="neon-glow-cyan"
          style={{ width: "100%" }}
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "1rem",
            fontSize: "0.85rem",
            color: "var(--muted-foreground)",
          }}
        >
          Don’t have an account?{" "}
          {/* ✅ replaced <a href="#"> with <Link> */}
          <Link
            to="/register"
            style={{
              color: "var(--primary)",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}
