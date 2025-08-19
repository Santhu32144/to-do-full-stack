import React, { useEffect, useState } from "react";
import axios from "axios";
import Create from "./Create.jsx";

function Home() {
  const [todos, setTodos] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:3001/get")
      .then((result) => setTodos(result.data))
      .catch((err) => console.log(err));
  }, []);

  const addTask = (newTask) => {
    setTodos([...todos, newTask]);
  };

  const deleteTask = (id) => {
    // setTodos(todos.filter((_, i) => i !== index));
    axios
      .delete("http://localhost:3001/delete/" + id)
      .then((result) => location.reload())
      .catch((err) => console.log(err));
  };

  const handleEdit = (id) => {
    axios
      .put("http://localhost:3001/update/" + id)
      .then((result) => location.reload())
      .catch((err) => console.log(err));
  };

  return (
    <>
      <Create onAdd={addTask} />
      <ul className="todo-list">
        {todos.length === 0 && (
          <li style={{ color: "#a78bfa", textAlign: "center" }}>
            No tasks yet!
          </li>
        )}
        {todos.map((todo, idx) => (
          <li
            key={idx}
            className="todo-item"
            style={{ background: "#ede9fe", borderRadius: 8, marginBottom: 8 }}
            onClick={() => handleEdit(todo._id)}
          >
            <span
              style={
                todo.done
                  ? {
                      textDecoration: "line-through",
                      color: "#7c3aed",
                      fontWeight: 500,
                    }
                  : { color: "#7c3aed", fontWeight: 500 }
              }
            >
              {todo.task}
            </span>
            <button onClick={() => deleteTask(todo._id)} className="delete-btn">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Home;
