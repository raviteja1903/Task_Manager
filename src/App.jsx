import { useEffect, useState } from "react";
import { fetchTasks, createTask, updateTask, deleteTask } from "../api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css"

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
      alert("Could not load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAdd = async (title) => {
    try {
      const newTask = await createTask({ title });
      setTasks((prev) => [newTask, ...prev]);
    } catch (err) {
      console.error(err);
      alert("Could not add task");
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      const updated = await updateTask(id, { completed });
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      console.error(err);
      alert("Could not update task");
    }
  };

  const handleEdit = async (id, title) => {
    try {
      const updated = await updateTask(id, { title });
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err) {
      console.error(err);
      alert("Could not edit task");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
      alert("Could not delete task");
    }
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">Simple Task Manager</h1>
      <TaskForm onAdd={handleAdd} />
      {loading ? (
        <p>Loading...</p>
      ) : (
        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
