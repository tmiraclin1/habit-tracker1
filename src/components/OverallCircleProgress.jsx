function OverallCircleProgress({ percent }) {

  let quote = "Let’s begin 🌱";
  if (percent > 20) quote = "Good start ✨";
  if (percent > 40) quote = "Growing steady 🌿";
  if (percent > 60) quote = "Strong rhythm 💫";
  if (percent > 80) quote = "Excellent focus 🌟";
  if (percent === 100) quote = "Mastery month 🏆";

  return (
    <div className="text-center mb-4">

      <div style={{
        width: 150,
        height: 150,
        borderRadius: "50%",
        background: "conic-gradient(#a8e6cf " + percent + "%, #eee 0)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "auto",
        boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        animation: "float 3s ease-in-out infinite"
      }}>

        <div style={{
          width: 110,
          height: 110,
          borderRadius: "50%",
          background: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          fontFamily: "Playfair Display, serif"
        }}>
          <div style={{ fontSize: 26, fontWeight: 700 }}>
            {percent}%
          </div>
          <small style={{ opacity: .6 }}>complete</small>
        </div>

      </div>

      <p className="mt-3" style={{ fontStyle: "italic" }}>
        {quote}
      </p>

      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>

    </div>
  );
}
export default OverallCircleProgress