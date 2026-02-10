function HabitProgress({ habits, days }) {
  return (
    <div
      className="card p-3 shadow-sm"
      style={{ fontFamily: "Times New Roman, serif" }}
    >
      <h5 style={{
        fontWeight: 700,
        letterSpacing: 0.5
      }}>
        Progress
      </h5>

      {habits.map(h => {
        const done = h.days.filter(Boolean).length;
        const percent = Math.round((done / days) * 100);

        return (
          <div key={h.id} className="mb-3">
            <div style={{ fontSize: 14 }}>
              {h.name}
            </div>

            <div className="progress mt-1">
              <div
                className="progress-bar"
                style={{ width: percent + "%" }}
              >
                {percent}%
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default HabitProgress