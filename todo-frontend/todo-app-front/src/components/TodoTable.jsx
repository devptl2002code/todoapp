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
    <div className="p-5 max-w-4xl mx-auto">
      {/* <h2 className="text-2xl font-semibold mb-4">TODO List</h2> */}
      <button
        onClick={fetchTodos}
        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
      >
        Refresh
      </button>
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead className="bg-gray-200 dark:bg-gray-900">
            <tr>
              <th className="border p-2 text-left">Title</th>
              <th className="border p-2 text-left">Description</th>
              <th className="border p-2 text-left">Completed</th>
              <th className="border p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {todos.map((todo) => (
              <tr key={todo.todoid} className="border-t">
                <td className="border p-2">
                  {editTodoId === todo.todoid ? (
                    <input
                      className="w-full p-1 border rounded dark:bg-gray-900"
                      value={form.title}
                      onChange={(e) =>
                        setForm({ ...form, title: e.target.value })
                      }
                    />
                  ) : (
                    todo.title
                  )}
                </td>
                <td className="border p-2">
                  {editTodoId === todo.todoid ? (
                    <input
                      className="w-full p-1 border rounded dark:bg-gray-900"
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                    />
                  ) : (
                    todo.description
                  )}
                </td>
                <td className="border p-2">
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
                <td className="border p-2 space-x-2">
                  {editTodoId === todo.todoid ? (
                    <>
                      <button
                        onClick={handleUpdate}
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditTodoId(null)}
                        className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEditClick(todo)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(todo.todoid)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {todos.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">
                  No TODOs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
