import { useEffect, useState } from "react";

const quotes = [
  "Small steps still move you forward 🌱",
  "Consistency beats motivation ✨",
  "You are building a better you 💫",
  "Little habits create big change 🌿",
  "Show up for yourself today 🤍",
  "Progress, not perfection 🌸",
  "Discipline is self-love 💛",
  "One day at a time 🌼"
];

function QuoteBanner() {
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      const q = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(q);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="mb-4 p-4 text-center"
      style={{
        borderRadius: 22,
        background: "linear-gradient(135deg, #fff6f0, #f3f7ff)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
        backdropFilter: "blur(6px)"
      }}
    >
      <div
        style={{
          fontFamily: "Playfair Display, serif",
          fontSize: 22,
          fontStyle: "italic",
          color: "#6b7280",
          letterSpacing: 0.5,
          transition: "opacity 0.4s ease"
        }}
      >
        {quote}
      </div>
    </div>
  );
}
export default QuoteBanner