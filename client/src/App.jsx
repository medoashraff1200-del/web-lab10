import { useEffect, useState } from "react";
import { addTodo, deleteTodo, getTodos, setDone } from "./api";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  // Runs an API call, then reloads the list.
  async function run(action) {
    try {
      await action?.();
      setTodos(await getTodos());
      setError("");
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  useEffect(() => {
    run();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() && (await run(() => addTodo(title)))) setTitle("");
  }

  return (
    <main>
      <h1>Todos</h1>
      <form onSubmit={handleSubmit}>
        <input
          aria-label="New todo"
          placeholder="What needs doing?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button>Add</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {todos.map((t) => (
          <li key={t._id}>
            <label className={t.done ? "done" : ""}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => run(() => setDone(t._id, !t.done))}
              />
              {t.title}
            </label>
            <button onClick={() => run(() => deleteTodo(t._id))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
