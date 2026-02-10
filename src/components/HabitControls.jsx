import { useState } from "react";

function HabitControls({ onAdd }) {
  const [name, setName] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd(name);
    setName("");
  };

  return (
    <div
      className="card p-3 shadow-sm"
      style={{ fontFamily: "Times New Roman, serif" }}
    >
      <h5 style={{ fontWeight: 700 }}>
        Add New Habit
      </h5>

      <div className="d-flex gap-2">
        <input
          className="form-control"
          placeholder="Enter habit name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          className="btn btn-success"
          onClick={handleAdd}
        >
          Add
        </button>
      </div>
    </div>
  );
}
export default HabitControls