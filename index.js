const express = require('express');
const cors = require('cors');
const todosRouter = require('./routes/todos');

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
res.json({ message: 'Todo REST API (in-memory). See /todos' });
});

app.use('/todos', todosRouter);

// 404 handler
app.use((_req, res) => {
res.status(404).json({ message: 'Not found' });
});

app.listen(PORT, () => {
console.log(`Server listening on http://localhost:${PORT}`);
});
