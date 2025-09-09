import React, { useEffect, useState } from "react";
import { Card, Button, Modal, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import Loader from "../Components/Spinner";
import {
  FaPlus,
  FaTrash,
  FaEdit,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  useEffect(() => {
    if (loggedInUser) {
      setLoading(true);
      setTimeout(() => {
        const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
        const userTasks = allTasks.filter(
          (task) => task.userId === loggedInUser.id
        );
        setTasks(userTasks);
        setLoading(false);
      }, 500);
    } else {
      setLoading(false);
    }
  }, []);

  const saveTasks = (updatedTasks) => {
    const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const newAllTasks = [
      ...allTasks.filter((task) => task.userId !== loggedInUser.id),
      ...updatedTasks,
    ];
    localStorage.setItem("tasks", JSON.stringify(newAllTasks));
    setTasks(updatedTasks);
  };

  const handleSaveTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editId) {
      const updatedTasks = tasks.map((task) =>
        task.id === editId ? { ...task, title } : task
      );
      saveTasks(updatedTasks);
      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        userId: loggedInUser.id,
        title,
        completed: false,
      };
      saveTasks([...tasks, newTask]);
    }

    setTitle("");
    setShowModal(false);
  };

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks(updatedTasks);
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    saveTasks(updatedTasks);
  };

  const startEdit = (id, currentTitle) => {
    setEditId(id);
    setTitle(currentTitle);
    setShowModal(true);
  };

  if (!loggedInUser) {
    return <p className="text-center mt-5"> Please login to manage tasks.</p>;
  }

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>{loggedInUser.name}'s Tasks</h2>
        <Button
          variant="primary"
          onClick={() => {
            setEditId(null);
            setTitle("");
            setShowModal(true);
          }}
        >
          <FaPlus className="me-2" /> Add Task
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : tasks.length > 0 ? (
        <div className="row">
          {tasks.map((task) => (
            <div key={task.id} className="col-md-4 mb-4">
              <Card
                className={`shadow-sm h-100 ${
                  task.completed ? "border-success" : "border-light"
                }`}
              >
                <Card.Body>
                  <Card.Title
                    style={{
                      color: task.completed ? "green" : "#000",
                    }}
                  >
                    {task.title}
                  </Card.Title>

                  <div className="d-flex justify-content-between mt-3">
                    <Button
                      variant={task.completed ? "success" : "outline-success"}
                      size="sm"
                      onClick={() => toggleTask(task.id)}
                    >
                      {task.completed ? <FaCheckCircle /> : "Mark Done"}
                    </Button>

                    <div>
                      <Button
                        variant="info"
                        size="sm"
                        className="me-2"
                        as={Link}
                        to={`/task/${task.id}`}
                      >
                        View
                      </Button>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => startEdit(task.id, task.title)}
                      >
                        <FaEdit />
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => deleteTask(task.id)}
                      >
                        <FaTrash />
                      </Button>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted">No tasks yet. Add your first task!</p>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? "Edit Task" : "Add Task"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSaveTask}>
            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </Form.Group>
            <Button type="submit" variant="primary" className="w-100">
              {editId ? "Update Task" : "Add Task"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Tasks;
