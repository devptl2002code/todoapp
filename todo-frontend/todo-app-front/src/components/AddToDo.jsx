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
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Add New TODO</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />
        </div>
        <div>
          <label>Description: </label>
          <br />
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
            rows={4}
            style={{ width: "100%", padding: "8px" }}
          ></textarea>
        </div>
        <button type="submit" style={{ marginTop: "10px" }}>
          Add TODO
        </button>
      </form>
      {message && <p style={{ marginTop: "15px" }}>{message}</p>}
    </div>
  );
}
