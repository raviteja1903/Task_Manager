import React, { useState } from "react";
import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";
import "./TaskList.css"

export default function TaskList({ tasks = [], onToggle, onEdit, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const startEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
  };

  const submitEdit = (e, id) => {
    e.preventDefault();
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    onEdit(id, trimmed);
    setEditingId(null);
    setEditTitle("");
  };

  return (
    <ul className="list-group">
      {tasks.length === 0 && <li className="list-group-item">No tasks</li>}
      {tasks.map(task => (
        <li key={task._id} className="list-group-item d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center" style={{ gap: "0.75rem" }}>
            <input className="form-check-input" type="checkbox" checked={task.completed} onChange={() => onToggle(task._id, !task.completed)} />
            {editingId === task._id ? (
              <form onSubmit={(e) => submitEdit(e, task._id)} className="d-flex" style={{ gap: "0.5rem" }}>
                <input className="form-control" value={editTitle} onChange={e => setEditTitle(e.target.value)} />
                <button className="btn btn-success btn-sm" type="submit"><FaCheck /></button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
              </form>
            ) : (
              <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>{task.title}</span>
            )}
          </div>

          <div>
            {editingId !== task._1d && (
              <>
                <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => startEdit(task)} title="Edit"><FaEdit /></button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(task._id)} title="Delete"><FaTrash /></button>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
