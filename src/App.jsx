import { useState, useEffect } from "react";
import HabitTable from "./components/HabitTable";
import HabitProgress from "./components/HabitProgress";
import OverallCircleProgress from "./components/OverallCircleProgress";
import HabitControls from "./components/HabitControls";
import QuoteBanner from "./components/QuoteBanner";

const DAYS = 29;

const defaultHabits = [
  "Rise & Shine (8 AM)",
  "Weight Check-in",
  "Bible Reading & Prayer",
  "Study Session",
  "Tamil Alphabets",
  "Vitamin Tablet",
  "Hydration 3L",
  "Music Practice",
  "Workout Time",
  "Self-Care"
].map((name, i) => ({
  id: i + 1,
  name,
  days: Array(DAYS).fill(false)
}));

function App() {

  const saved = localStorage.getItem("habitData");
  const [habits, setHabits] = useState(
    saved ? JSON.parse(saved) : defaultHabits
  );

  useEffect(() => {
    localStorage.setItem("habitData", JSON.stringify(habits));
  }, [habits]);

  const toggleDay = (habitId, dayIndex) => {
    setHabits(habits.map(h => {
      if (h.id !== habitId) return h;

      const updated = [...h.days];
      updated[dayIndex] = !updated[dayIndex];

      return { ...h, days: updated };
    }));
  };

  const addHabit = (name) => {
    setHabits([
      ...habits,
      {
        id: Date.now(),
        name,
        days: Array(DAYS).fill(false)
      }
    ]);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const editHabit = (id, newName) => {
    setHabits(habits.map(h =>
      h.id === id ? { ...h, name: newName } : h
    ));
  };

  const totalDone = habits.reduce(
    (sum, h) => sum + h.days.filter(Boolean).length,
    0
  );

  const overallPercent = habits.length === 0
    ? 0
    : Math.round((totalDone / (habits.length * DAYS)) * 100);

  return (
    <div className="container my-4">

      <h2 className="text-center mb-2">
        🌿 Habit Dashboard Tracker
      </h2>

      <QuoteBanner />

      <OverallCircleProgress percent={overallPercent} />

      <div className="row mt-3">

        <div className="col-md-9">
          <HabitTable
            habits={habits}
            toggleDay={toggleDay}
            onDelete={deleteHabit}
            onEdit={editHabit}
          />
        </div>

        <div className="col-md-3">
          <HabitProgress habits={habits} days={DAYS} />
        </div>

      </div>

      <div className="mt-4">
        <HabitControls onAdd={addHabit} />
      </div>

    </div>
  );
}
export default App