const API = "http://localhost:5000/api/todos";

export const getTodos = () => fetch(API).then(res => res.json());

export const addTodo = (todo) =>
  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo)
  }).then(res => res.json());

export const updateTodo = (id, todo) =>
  fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo)
  }).then(res => res.json());

export const deleteTodo = (id) =>
  fetch(`${API}/${id}`, { method: "DELETE" }).then(res => res.json());
