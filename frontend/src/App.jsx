import React, { useCallback, useEffect, useState } from "react";
import { api } from "./api";

const emptyTask = { title: "", description: "", status: "todo" };

function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    try {
      const body = mode === "register" ? form : { email: form.email, password: form.password };
      const result = await api(`/auth/${mode}`, { method: "POST", body: JSON.stringify(body) });
      localStorage.setItem("token", result.data.token);
      localStorage.setItem("user", JSON.stringify(result.data.user));
      onAuthenticated(result.data.user);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-card">
        <p className="eyebrow">Primetrade.ai Assignment</p>
        <h1>Task Board</h1>
        <p className="muted">A small REST API demo with authentication and role-based access.</p>
        <div className="tabs">
          {["login", "register"].map((tab) => (
            <button className={mode === tab ? "active" : ""} key={tab} onClick={() => { setMode(tab); setMessage(""); }}>
              {tab}
            </button>
          ))}
        </div>
        <form onSubmit={submit}>
          {mode === "register" && <input placeholder="Name" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />}
          <input type="email" placeholder="Email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          <input type="password" placeholder="Password" required minLength={mode === "register" ? 8 : 1} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          {message && <p className="message error">{message}</p>}
          <button className="primary" type="submit">{mode === "login" ? "Log in" : "Create account"}</button>
        </form>
      </section>
    </main>
  );
}

function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyTask);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      const result = await api("/tasks");
      setTasks(result.data);
    } catch (error) {
      setMessage(error.message);
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  async function submit(event) {
    event.preventDefault();
    try {
      const path = editingId ? `/tasks/${editingId}` : "/tasks";
      const method = editingId ? "PATCH" : "POST";
      const result = await api(path, { method, body: JSON.stringify(form) });
      setMessage(result.message);
      setForm(emptyTask);
      setEditingId(null);
      await loadTasks();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function remove(id) {
    try {
      const result = await api(`/tasks/${id}`, { method: "DELETE" });
      setMessage(result.message);
      await loadTasks();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function edit(task) {
    setEditingId(task._id);
    setForm({ title: task.title, description: task.description, status: task.status });
  }

  return (
    <main className="dashboard">
      <header>
        <div>
          <p className="eyebrow">Protected Dashboard</p>
          <h1>Welcome, {user.name}</h1>
          <p className="muted">Signed in as <strong>{user.role}</strong></p>
        </div>
        <button className="secondary" onClick={onLogout}>Log out</button>
      </header>
      {message && <p className="message">{message}</p>}
      <section className="grid">
        <form className="panel" onSubmit={submit}>
          <h2>{editingId ? "Update task" : "Create task"}</h2>
          <input placeholder="Task title" required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
          <textarea placeholder="Description" rows="5" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
          <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
          <button className="primary" type="submit">{editingId ? "Save changes" : "Add task"}</button>
          {editingId && <button className="secondary" type="button" onClick={() => { setEditingId(null); setForm(emptyTask); }}>Cancel</button>}
        </form>
        <section className="tasks">
          <h2>{user.role === "admin" ? "All tasks" : "My tasks"}</h2>
          {tasks.length === 0 && <p className="muted">No tasks yet. Add your first one.</p>}
          {tasks.map((task) => (
            <article className="task-card" key={task._id}>
              <div>
                <span className={`status ${task.status}`}>{task.status}</span>
                <h3>{task.title}</h3>
                <p>{task.description || "No description"}</p>
                {user.role === "admin" && <small>Owner: {task.owner?.email}</small>}
              </div>
              <div className="actions">
                <button className="secondary" onClick={() => edit(task)}>Edit</button>
                <button className="danger" onClick={() => remove(task._id)}>Delete</button>
              </div>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  return user ? <Dashboard user={user} onLogout={logout} /> : <AuthScreen onAuthenticated={setUser} />;
}
