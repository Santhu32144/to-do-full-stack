import React, { useState } from "react";
import axios from "axios";

function Create({ onAdd }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() !== "") {
      axios
        .post("http://localhost:3001/add", { task: input.trim() })
        .then((result) => {
          location.reload();
          if (onAdd) onAdd(result.data);
          setInput("");
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task"
        onKeyDown={(e) => {
          if (e.key === "Enter") handleAdd();
        }}
        style={{ borderColor: "#a78bfa", fontSize: 18 }}
      />
      <button
        onClick={handleAdd}
        style={{ background: "#a78bfa", fontWeight: 600 }}
      >
        Add
      </button>
    </div>
  );
}

export default Create;
