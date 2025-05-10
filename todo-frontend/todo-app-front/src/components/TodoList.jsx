import { useEffect, useState } from "react";
import axios from "axios";

export default function TodoList() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    // Fetch all todos from backend
    axios
      .get("http://localhost:9090/todo/getall") // Adjust endpoint if needed
      .then((res) => {
        setTodos(res.data);
      })
      .catch((err) => {
        console.error("Error fetching TODOs:", err);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>TODO List</h2>
      {todos.length === 0 ? (
        <p>No TODOs found</p>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {todos.map((todo) => (
              <tr key={todo.todoid}>
                <td>{todo.title}</td>
                <td>{todo.description}</td>
                <td>{todo.completed ? "Completed" : "Pending"}</td>
                <td>{new Date(todo.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
