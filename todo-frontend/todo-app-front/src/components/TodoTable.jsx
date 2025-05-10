import { useEffect, useState } from "react";
import axios from "axios";

export default function TodoTable() {
  const [todos, setTodos] = useState([]);
  const [editTodoId, setEditTodoId] = useState(null);
  const [form, setForm] = useState({ title: "", desc: "", iscompleted: false });

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:9090/todo/getall");
      setTodos(res.data);
    } catch (err) {
      console.error("Failed to fetch TODOs:", err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleEditClick = (todo) => {
    setEditTodoId(todo.todoid);
    setForm({
      title: todo.title,
      description: todo.description,
      iscompleted: todo.completed,
    });
  };

  const handleUpdate = async () => {
    try {
      const params = new URLSearchParams();
      params.append("title", form.title);
      params.append("description", form.description);
      params.append("todoid", editTodoId);
      params.append("iscompleted", form.iscompleted);

      await axios.post("http://localhost:9090/todo/edit/info", params, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      setEditTodoId(null);
      setForm({ title: "", description: "", iscompleted: false });
      fetchTodos();
    } catch (err) {
      console.error("Failed to update TODO:", err);
    }
  };

  const handleDelete = async (todoid) => {
    try {
      await axios.get("http://localhost:9090/todo/delete/info", {
        params: { todoid },
      });
      fetchTodos();
    } catch (err) {
      console.error("Failed to delete TODO:", err);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h2>TODO List</h2>
      <table border="1" width="100%" cellPadding="8">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Completed</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => (
            <tr key={todo.todoid}>
              <td>
                {editTodoId === todo.todoid ? (
                  <input
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                  />
                ) : (
                  todo.title
                )}
              </td>
              <td>
                {editTodoId === todo.todoid ? (
                  <input
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                  />
                ) : (
                  todo.description
                )}
              </td>
              <td>
                {editTodoId === todo.todoid ? (
                  <input
                    type="checkbox"
                    checked={form.iscompleted}
                    onChange={(e) =>
                      setForm({ ...form, iscompleted: e.target.checked })
                    }
                  />
                ) : todo.completed ? (
                  "Yes"
                ) : (
                  "No"
                )}
              </td>
              <td>
                {editTodoId === todo.todoid ? (
                  <>
                    <button onClick={handleUpdate}>Save</button>
                    <button onClick={() => setEditTodoId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEditClick(todo)}>Edit</button>
                    <button onClick={() => handleDelete(todo.todoid)}>
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
          {todos.length === 0 && (
            <tr>
              <td colSpan="4" align="center">
                No TODOs found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
