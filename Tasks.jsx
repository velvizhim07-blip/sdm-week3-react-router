import { useEffect, useState } from "react";

const STORAGE_KEY = "focusflow-week3-tasks";
const starterTasks = [
  { id: 1, title: "Explore React Router", completed: true },
  { id: 2, title: "Build three application pages", completed: false },
  { id: 3, title: "Practise useState and useEffect", completed: false }
];

function readSavedTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterTasks;
  } catch {
    return starterTasks;
  }
}

export default function Tasks() {
  const [tasks, setTasks] = useState(readSavedTasks);
  const [newTask, setNewTask] = useState("");

  // Save the task list whenever it changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(event) {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Date.now(), title, completed: false }
    ]);
    setNewTask("");
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  }

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <section className="content-page tasks-page">
      <p className="eyebrow"><span className="eyebrow-line" /> YOUR WORKSPACE</p>
      <div className="tasks-heading">
        <div><h1 className="page-title">Your tasks<span>.</span></h1><p className="lead">Write it down. Take it one step at a time.</p></div>
        <div className="task-count"><strong>{completedCount}/{tasks.length}</strong><span>completed</span></div>
      </div>

      <form className="add-task-form" onSubmit={addTask}>
        <label className="sr-only" htmlFor="new-task">New task</label>
        <input
          id="new-task"
          type="text"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="What would you like to work on?"
          maxLength={100}
        />
        <button className="button button-primary" type="submit">Add task <span aria-hidden="true">+</span></button>
      </form>

      <div className="task-list" aria-live="polite">
        {tasks.length === 0 ? (
          <div className="empty-state"><span>✦</span><strong>No tasks yet</strong><p>Add a task above to get started.</p></div>
        ) : tasks.map((task) => (
          <article className={`task-item${task.completed ? " task-completed" : ""}`} key={task.id}>
            <label className="task-label">
              <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
              <span className="custom-checkbox">{task.completed ? "✓" : ""}</span>
              <span>{task.title}</span>
            </label>
            <button className="delete-button" type="button" onClick={() => deleteTask(task.id)} aria-label={`Delete ${task.title}`}>×</button>
          </article>
        ))}
      </div>
      <p className="storage-hint"><span className="status-dot" /> Your tasks are saved in this browser on this device.</p>
    </section>
  );
}
