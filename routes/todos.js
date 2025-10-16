const express = require('express');
const router = express.Router();

let todos = [];

// GET all todos
router.get('/', (req, res) => {
  res.json(todos);
});

// POST a new todo
router.post('/', (req, res) => {
  const text = req.body?.text
  if (!text) {
    return res.status(400).json({ message: "text is required" });
  }

  const todo = {
    id: Date.now(),
    text: text,
    completed: false
  };

  todos.push(todo);
  res.status(201).json(todo);
});

// PATCH UPDATE TODO
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const todo = todos.find(t => t.id === Number(id));
  if (!todo) return res.status(404).json({ message: 'Todo not found' });


  const { text, completed } = todo || {};


  if (text !== undefined) todo.text = String(text);

  if (completed !== undefined) {
    if (typeof completed === "boolean") {
      todo.completed = !completed;
    } else if (typeof completed === "string") {
      todo.completed = completed.toLowerCase() === "true";
    }
  }

  res.json(todo);
});




// DELETE todo
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  todos = todos.filter(t => t.id != id);
  res.status(204).end();
});

module.exports = router;
