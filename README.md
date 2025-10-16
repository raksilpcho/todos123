Server runs at `http://localhost:4000`

## 🧪 Endpoints
- `GET /todos` → Get all todos
- `POST /todos` → Create new todo
- `PATCH /todos/:id` → Update todo
- `DELETE /todos/:id` → Delete todo


Sample Use
`POST`. http://localhost:4000/todos
Body : {
  "text": "ZAs"
}
Response : 
    {
    "id": 1760592408413,
    "text": "ZAs",
    "completed": false
}

