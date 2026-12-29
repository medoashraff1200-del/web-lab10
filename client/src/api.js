// Vite bakes this value in at BUILD time.
const API = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

async function request(path, options) {
  const res = await fetch(`${API}/api/todos${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

export const getTodos = () => request("");
export const addTodo = (title) =>
  request("", { method: "POST", body: JSON.stringify({ title }) });
export const setDone = (id, done) =>
  request(`/${id}`, { method: "PATCH", body: JSON.stringify({ done }) });
export const deleteTodo = (id) => request(`/${id}`, { method: "DELETE" });
