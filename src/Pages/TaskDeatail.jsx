import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button, Container, Badge } from "react-bootstrap";
import { FaCheckCircle, FaTimesCircle, FaArrowLeft } from "react-icons/fa";

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const [task, setTask] = useState(null);

  useEffect(() => {
    if (loggedInUser) {
      const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
      const foundTask = allTasks.find(
        (t) => t.id === Number(id) && t.userId === loggedInUser.id
      );
      setTask(foundTask);
    } else {
      navigate("/login");
    }
  }, [id, loggedInUser, navigate]);

  const toggleComplete = () => {
    const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const updatedTasks = allTasks.map((t) =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    );
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setTask({ ...task, completed: !task.completed });
  };

  if (!loggedInUser) {
    return <p className="text-center mt-5"> Please login to view tasks.</p>;
  }

  if (!task) {
    return <p className="text-center mt-5"> Task not found.</p>;
  }

  return (
    <Container className="mt-5" style={{ maxWidth: "600px" }}>
      <Card className="shadow-lg">
        <Card.Body>
          <Card.Title className="mb-3">{task.title}</Card.Title>

          <Card.Text>
            Status:{" "}
            <Badge bg={task.completed ? "success" : "danger"} className="p-2">
              {task.completed ? (
                <>
                  <FaCheckCircle className="me-1" /> Completed
                </>
              ) : (
                <>
                  <FaTimesCircle className="me-1" /> Pending
                </>
              )}
            </Badge>
          </Card.Text>

          <Card.Text>
            Created At:{" "}
            {new Date(task.id).toLocaleString(undefined, {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </Card.Text>

          <Button
            variant={task.completed ? "outline-success" : "success"}
            onClick={toggleComplete}
            className="mt-3"
          >
            {task.completed ? "Mark as Pending" : "Mark as Completed"}
          </Button>
        </Card.Body>
      </Card>

      <div className="text-center mt-4">
        <Button
          style={{
            backgroundColor: "#0274BD",
            borderColor: "#0274BD",
          }}
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft className="me-2" /> Back
        </Button>
      </div>
    </Container>
  );
}

export default TaskDetails;
