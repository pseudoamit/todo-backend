const Todo = require("../models/Todo");

// POST /api/todos
exports.createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || title.trim() === "") {
      return res.status(400).json({ message: "title is required" });
    }

    const todo = new Todo({ title: title.trim() });
    const saved = await todo.save();

    return res.status(201).json(saved);
  } catch (error) {
    console.error("createTodo error:", error);
    return res.status(500).json({ message: "Server error creating todo" });
  }
};

// GET /api/todos
exports.getTodos = async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    return res.json(todos);
  } catch (error) {
    console.error("getTodos error:", error);
    return res.status(500).json({ message: "Server error fetching todos" });
  }
};

// PUT /api/todos/:id
exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;
    const todo = await Todo.findByIdAndUpdate(id, { completed }, { new: true });
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    return res.json(todo);
  } catch (error) {
    console.error("updateTodo error:", error);
    return res.status(500).json({ message: "Server error updating todo" });
  }
};

// DELETE /api/todos/:id
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });
    return res.json({ message: "Todo deleted" });
  } catch (error) {
    console.error("deleteTodo error:", error);
    return res.status(500).json({ message: "Server error deleting todo" });
  }
};
