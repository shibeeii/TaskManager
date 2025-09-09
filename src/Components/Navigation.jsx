import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaUserPlus, FaSignInAlt, FaTasks, FaSignOutAlt } from "react-icons/fa";

function Navigation() {
  const navigate = useNavigate();
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <Navbar
      expand="lg"
      style={{ backgroundColor: "#0274BD" }}
      variant="dark"
      className="shadow-sm"
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold d-flex align-items-center"
        >
          <FaTasks className="me-2" />
          TaskManager
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto d-flex flex-wrap align-items-center gap-2">
            {!loggedInUser ? (
              <>
                <Nav.Link
                  as={Link}
                  to="/signup"
                  className="p-0"
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    variant="light"
                    size="sm"
                    className="d-flex align-items-center"
                  >
                    <FaUserPlus className="me-1" /> Signup
                  </Button>
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/login"
                  className="p-0"
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    variant="light"
                    size="sm"
                    className="d-flex align-items-center"
                  >
                    <FaSignInAlt className="me-1" /> Login
                  </Button>
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link
                  as={Link}
                  to="/tasks"
                  className="p-0"
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    variant="light"
                    size="sm"
                    className="d-flex align-items-center"
                  >
                    <FaTasks className="me-1" /> My Tasks
                  </Button>
                </Nav.Link>
                <Button
                  variant="outline-light"
                  size="sm"
                  className="d-flex align-items-center"
                  onClick={handleLogout}
                >
                  <FaSignOutAlt className="me-1" /> Logout
                </Button>
                <Navbar.Text className="ms-2 text-light">
                  👋 Hello, <strong>{loggedInUser.name}</strong>
                </Navbar.Text>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;
