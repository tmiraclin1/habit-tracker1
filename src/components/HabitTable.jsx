import { useState } from "react";

const DAYS = 29;

function HabitTable({ habits, toggleDay, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (habit) => {
    setEditingId(habit.id);
    setEditText(habit.name);
  };

  const saveEdit = (id) => {
    if (editText.trim()) onEdit(id, editText);
    setEditingId(null);
  };

  const messages = ["Wow!", "Great!", "Nice!", "Proud!", "Strong!", "Done!"];

  return (
    <div
      style={{
        overflowX: "auto",
        width: "100%",
        borderRadius: 20,
        boxShadow: "0 12px 30px rgba(0,0,0,0.06)",
        background: "white"
      }}
    >
      <table
        className="table align-middle text-center mb-0"
        style={{ minWidth: 1700 }}
      >

        <thead style={{ fontFamily: "Times New Roman, serif" }}>
          <tr style={{ background: "#f8f5f2" }}>
            <th style={{ minWidth: 220, fontWeight: 700 }}>Habit</th>
            <th style={{ fontWeight: 700 }}>Done</th>

            {Array.from({ length: DAYS }, (_, i) => (
              <th key={i} style={{ fontSize: 12, fontWeight: 600 }}>
                {i + 1}
              </th>
            ))}

            <th style={{ fontWeight: 700 }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {habits.map((h) => {
            const doneCount = h.days.filter(Boolean).length;

            return (
              <tr key={h.id}>

                <td className="text-start px-3">
                  {editingId === h.id ? (
                    <div className="d-flex gap-2">
                      <input
                        className="form-control form-control-sm"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        style={{
                          fontFamily: "Playfair Display, serif",
                          fontStyle: "italic"
                        }}
                      />
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => saveEdit(h.id)}
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <span
                      style={{
                        fontFamily: "Playfair Display, serif",
                        fontStyle: "italic",
                        fontSize: 18,
                        color: "#5c5470"
                      }}
                    >
                      {h.name}
                    </span>
                  )}
                </td>

                <td>
                  <span
                    style={{
                      fontFamily: "Times New Roman, serif",
                      background: "#e7f5ec",
                      color: "#2d6a4f",
                      padding: "6px 10px",
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 600
                    }}
                  >
                    {doneCount}/{DAYS}
                  </span>
                </td>

                {h.days.map((done, i) => {
                  const msg = messages[i % messages.length];

                  return (
                    <td key={i}>
                      <div
                        onClick={() => toggleDay(h.id, i)}
                        style={{
                          minWidth: 34,
                          height: 34,
                          borderRadius: 10,
                          cursor: "pointer",
                          background: done
                            ? "linear-gradient(135deg,#d8f3dc,#b7e4c7)"
                            : "#f1f1f1",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 10,
                          fontWeight: 700,
                          transition: "0.2s"
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.transform = "scale(1.1)")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.transform = "scale(1)")
                        }
                      >
                        {done && (
                          <>
                            <div>✓</div>
                            <div style={{ fontSize: 9 }}>{msg}</div>
                          </>
                        )}
                      </div>
                    </td>
                  );
                })}

                <td>
                  <button
                    className="btn btn-sm btn-outline-primary me-1"
                    onClick={() => startEdit(h)}
                  >
                    ✏️
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onDelete(h.id)}
                  >
                    🗑️
                  </button>
                </td>

              </tr>
            );
          })}
        </tbody>

      </table>
    </div>
  );
}
export default HabitTable