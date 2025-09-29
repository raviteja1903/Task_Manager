import React, { useState } from "react";
import "./TaskForm.css"

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle("");
  };
  return (
    <form className="mb-3" onSubmit={submit}>
      <div className="input-group">
        <input
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task..."
        />
        <button className="btn btn-primary" type="submit">
          Add
        </button>
      </div>
    </form>
  );
}
