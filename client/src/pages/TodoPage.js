import { useState, useEffect } from "react";
import { getTodos, addTodo, updateTodo, deleteTodo } from "../utils/api";
import logo from "../images/cropped_image 2.png";
import "../styles/Todo.css";

export default function TodoPage() {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = async () => {
    const data = await getTodos();
    setTodos(data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    if (!title.trim()) return;

    if (editing) {
      await updateTodo(editing, { title, description: "" });
    } else {
      await addTodo({ title, description: "" });
    }

    setTitle("");
    setEditing(null);
    load();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "5%" }}>
      <img src={logo} className="logo" alt="logo" />

      <h2>Today's Tasks</h2>

      <input
        style={{ width: "250px" }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task..."
      />

      <button onClick={submit}>
        {editing ? "Update" : "Add"}
      </button>

      <ul>
        {todos.map(todo => (
          <li key={todo._id} style={{ margin: "10px" }}>
            {todo.title || todo.text}


            <button
              onClick={() => {
                setTitle(todo.title);
                setEditing(todo._id);
              }}
            >
              Edit
            </button>

            <button
              onClick={() => {
                deleteTodo(todo._id);
                load();
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
