import React from "react";
import { Link } from "react-router-dom";
import { Button, Container } from "react-bootstrap";
import { FaArrowRight, FaSignInAlt, FaTasks } from "react-icons/fa";

function Home() {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0274BD, #56CCF2)",
        color: "#fff",
      }}
    >
      <Container className="text-center">
        <h1 className="fw-bold mb-3">Welcome to TaskManager</h1>
        <p className="lead mb-4">
          Organize your work, boost productivity, and manage tasks effortlessly.
        </p>

        {!loggedInUser ? (
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Button
              as={Link}
              to="/signup"
              variant="light"
              size="lg"
              className="fw-bold d-flex align-items-center justify-content-center"
              style={{ color: "#0274BD" }}
            >
              <FaArrowRight className="me-2" /> Get Started
            </Button>
            <Button
              as={Link}
              to="/login"
              variant="dark"
              size="lg"
              className="fw-bold d-flex align-items-center justify-content-center"
            >
              <FaSignInAlt className="me-2" /> Login
            </Button>
          </div>
        ) : (
          <div className="d-flex flex-column align-items-center gap-3">
            <h4 className="mb-0"> Welcome back, {loggedInUser.name}!</h4>
            <Button
              as={Link}
              to="/tasks"
              variant="light"
              size="lg"
              className="fw-bold d-flex align-items-center justify-content-center"
              style={{ color: "#0274BD" }}
            >
              <FaTasks className="me-2" /> Go to My Tasks
            </Button>
          </div>
        )}
      </Container>
    </div>
  );
}

export default Home; 