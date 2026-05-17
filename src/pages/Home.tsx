import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "30px",
        marginLeft: "240px",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          textAlign: "center",
          marginTop: "60px",
          marginBottom: "60px",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            marginBottom: "20px",
            textShadow: "0 0 20px cyan",
          }}
        >
          Welcome to StreamSphere
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#cbd5e1",
          }}
        >
          Watch live streams and premium entertainment
        </p>
      </div>

      {/* Search Bar */}
      <div
        style={{
          marginBottom: "40px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search streams..."
          style={{
            width: "400px",
            padding: "15px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
            fontSize: "16px",
            backgroundColor: "#1e293b",
            color: "white",
            boxShadow: "0 0 10px rgba(0,255,255,0.3)",
          }}
        />
      </div>

      {/* Trending Streams */}
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        🔥 Trending Streams
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* Music Card */}
        <div
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
          onClick={() =>
            navigate("/player", {
              state: {
                video:
                  "https://www.youtube.com/embed/jfKfPfyJRdk",
              },
            })
          }
          style={{
            width: "250px",
            backgroundColor: "#1e293b",
            borderRadius: "12px",
            overflow: "hidden",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 0 15px rgba(0,255,255,0.2)",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
            style={{
              width: "100%",
              height: "160px",
              objectFit: "cover",
            }}
          />

          <div style={{ padding: "10px" }}>
            <h3>🎵 Music Live</h3>
            <p>Watch premium concerts</p>
          </div>
        </div>

        {/* Gaming Card */}
        <div
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
          onClick={() =>
            navigate("/player", {
              state: {
                video:
                  "https://www.youtube.com/embed/5qap5aO4i9A",
              },
            })
          }
          style={{
            width: "250px",
            backgroundColor: "#1e293b",
            borderRadius: "12px",
            overflow: "hidden",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 0 15px rgba(0,255,255,0.2)",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            style={{
              width: "100%",
              height: "160px",
              objectFit: "cover",
            }}
          />

          <div style={{ padding: "10px" }}>
            <h3>🎮 Gaming Stream</h3>
            <p>Watch gamers live</p>
          </div>
        </div>

        {/* Movie Card */}
        <div
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
          onClick={() =>
            navigate("/player", {
              state: {
                video:
                  "https://www.youtube.com/embed/TcMBFSGVi1c",
              },
            })
          }
          style={{
            width: "250px",
            backgroundColor: "#1e293b",
            borderRadius: "12px",
            overflow: "hidden",
            cursor: "pointer",
            transition: "0.3s",
            boxShadow: "0 0 15px rgba(0,255,255,0.2)",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
            style={{
              width: "100%",
              height: "160px",
              objectFit: "cover",
            }}
          />

          <div style={{ padding: "10px" }}>
            <h3>🎬 Movie Premiere</h3>
            <p>Exclusive movie content</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;