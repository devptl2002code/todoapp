import { useState } from "react";
import axios from "axios";

export default function AddToDo() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const params = new URLSearchParams();
      params.append("title", title);
      params.append("desc", desc);

      const response = await axios.post(
        "http://localhost:9090/todo/add/info",
        params,
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      );

      setMessage(response.data);
      setTitle("");
      setDesc("");
    } catch (err) {
      console.error("Error adding todo:", err);
      setMessage("Failed to add TODO");
    }
  };

  return (
    <div className="p-5 max-w-md mx-auto">
      {/* <h2 className="text-2xl font-semibold mb-4">Add New TODO</h2> */}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Description:</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900"
          ></textarea>
        </div>
        <button
          type="submit"
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add TODO
        </button>
      </form>
      {message && <p className="mt-4 text-green-600 font-medium">{message}</p>}
    </div>
  );
}
