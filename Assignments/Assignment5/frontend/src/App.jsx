import { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Coursework');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function fetchTasks() {
    try {
      setLoading(true);
      setError('');
      const res = await fetch(`${API_BASE}/api/tasks`);
      if (!res.ok) throw new Error('Failed to load tasks');
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  async function handleAddTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      setError('');
      const res = await fetch(`${API_BASE}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, category, priority })
      });
      if (!res.ok) throw new Error('Failed to create task');
      const created = await res.json();
      setTasks((prev) => [created, ...prev]);
      setTitle('');
      setDescription('');
      setCategory('Coursework');
      setPriority('Medium');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(task) {
    try {
      setError('');
      const res = await fetch(`${API_BASE}/api/tasks/${task._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed })
      });
      if (!res.ok) throw new Error('Failed to update task');
      const updated = await res.json();
      setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      setError('');
      const res = await fetch(`${API_BASE}/api/tasks/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete task');
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const visibleTasks = tasks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    if (filter === 'completed') return matchesSearch && t.completed;
    if (filter === 'pending') return matchesSearch && !t.completed;
    return matchesSearch;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app-shell">
      <header className="header">
        <h1>MERN Study & Task Tracker</h1>
        <p>Full-stack task manager built with MongoDB, Express, React & Node.js</p>
      </header>

      <section className="stats-bar">
        <div className="stat-card">
          <span>Total</span>
          <strong>{tasks.length}</strong>
        </div>
        <div className="stat-card">
          <span>Completed</span>
          <strong>{completedCount}</strong>
        </div>
        <div className="stat-card">
          <span>Pending</span>
          <strong>{tasks.length - completedCount}</strong>
        </div>
      </section>

      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Task title (e.g. Finish REST API)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="form-row">
          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>
          <button type="submit">Add Task</button>
        </div>
      </form>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-group">
          {['all', 'pending', 'completed'].map((key) => (
            <button
              key={key}
              type="button"
              className={filter === key ? 'active' : ''}
              onClick={() => setFilter(key)}
            >
              {key[0].toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <p className="status-text">Loading tasks...</p>
      ) : visibleTasks.length === 0 ? (
        <p className="status-text">No tasks found. Add one above!</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <li key={task._id} className={`task-card ${task.completed ? 'done' : ''}`}>
              <div className="task-main">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task)}
                />
                <div>
                  <h3>{task.title}</h3>
                  {task.description && <p>{task.description}</p>}
                  <div className="badges">
                    <span className="badge">{task.category}</span>
                    <span className={`badge priority-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              </div>
              <button className="delete-btn" onClick={() => handleDelete(task._id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
