import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Form, Spinner } from "react-bootstrap";
import Loader from "../Components/Spinner";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const validUser = users.find(
        (user) => user.email === email && user.password === password
      );

      if (validUser) {
        localStorage.setItem("loggedInUser", JSON.stringify(validUser));
        setMessage(`Welcome back, ${validUser.name}!`);
        setEmail("");
        setPassword("");

        setTimeout(() => {
          navigate("/tasks");
        }, 800);
      } else {
        setMessage("Invalid email or password.");
      }

      setLoading(false);
    }, 1000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0274BD, #56CCF2)",
      }}
    >
      <Card className="p-4 shadow-lg" style={{ maxWidth: "400px", width: "100%", borderRadius: "12px" }}>
        <Card.Body>
          <h2 className="text-center mb-4 fw-bold" style={{ color: "#0274BD" }}>
            Login
          </h2>

          {loading ? (
            <div className="d-flex justify-content-center my-4">
              <Loader />
            </div>
          ) : (
            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ borderRadius: "8px" }}
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{ borderRadius: "8px" }}
                />
              </Form.Group>

              <Button
                type="submit"
                className="w-100 fw-bold"
                style={{ backgroundColor: "#0274BD", border: "none", borderRadius: "8px" }}
              >
                Login
              </Button>
            </Form>
          )}

          {message && (
            <p
              className="mt-3 text-center fw-semibold"
              style={{ color: message.includes("Invalid") ? "#FF4C4C" : "#28a745" }}
            >
              {message}
            </p>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

export default Login;
