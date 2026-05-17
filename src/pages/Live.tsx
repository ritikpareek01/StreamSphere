import { useNavigate } from "react-router-dom";
function Live() {
    const navigate = useNavigate();
  return (
    <div>
      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        🔴 Live Streams
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* Live Card 1 */}
        <div
          onClick={() =>
           navigate("/player")
          }
          style={{
            width: "300px",
            backgroundColor: "#1e293b",
            borderRadius: "10px",
            overflow: "hidden",
            cursor: "pointer",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
            }}
          />

          <div style={{ padding: "15px" }}>
            <h2>🎵 Lofi Live Radio</h2>
            <p>24/7 chill music stream</p>
          </div>
        </div>

        {/* Live Card 2 */}
        <div
          onClick={() =>
            window.open(
              "https://www.youtube.com/watch?v=5qap5aO4i9A",
              "_blank"
            )
          }
          style={{
            width: "300px",
            backgroundColor: "#1e293b",
            borderRadius: "10px",
            overflow: "hidden",
            cursor: "pointer",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
            }}
          />

          <div style={{ padding: "15px" }}>
            <h2>🎮 Gaming Live</h2>
            <p>Watch top gamers streaming</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Live;