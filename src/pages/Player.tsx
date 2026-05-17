import { useLocation } from "react-router-dom";

function Player() {
  const location = useLocation();

  const video =
    location.state?.video ||
    "https://www.youtube.com/embed/dQw4w9WgXcQ";

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1>🎬 Stream Player</h1>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <iframe
          width="900"
          height="500"
          src={video}
          title="Video Player"
          allowFullScreen
          style={{
            borderRadius: "15px",
            border: "none",
          }}
        ></iframe>
      </div>
    </div>
  );
}

export default Player;