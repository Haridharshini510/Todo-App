import express from "express";
import Todo from "../models/Todo.js";

const router = express.Router();

// ✅ Get all todos
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// ✅ Add new todo
router.post("/", async (req, res) => {
  const { title, description, completed } = req.body;
  
  const todo = new Todo({
    title,
    description: description || "",
    completed: completed || false
  });

  await todo.save();
  res.json(todo);
});

// ✅ Update todo
router.put("/:id", async (req, res) => {
  const { title, description, completed } = req.body;

  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    { title, description, completed },
    { new: true }
  );

  res.json(todo);
});

// ✅ Delete todo
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
});

export default router;
  