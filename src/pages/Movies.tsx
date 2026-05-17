import { useNavigate } from "react-router-dom";
function Movies() {
    const navigate = useNavigate();
  return (
    <div>
      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        🎬 Popular Movies
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* Movie 1 */}
        <div
          onClick={() =>
           navigate("/player")
          }
          style={{
            width: "250px",
            backgroundColor: "#1e293b",
            borderRadius: "10px",
            overflow: "hidden",
            cursor: "pointer",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
            style={{
              width: "100%",
              height: "160px",
              objectFit: "cover",
            }}
          />

          <div style={{ padding: "10px" }}>
            <h3>🔥 Avengers</h3>
            <p>Marvel action movie</p>
          </div>
        </div>

        {/* Movie 2 */}
        <div
          onClick={() =>
            window.open(
              "https://www.youtube.com/watch?v=EXeTwQWrcwY",
              "_blank"
            )
          }
          style={{
            width: "250px",
            backgroundColor: "#1e293b",
            borderRadius: "10px",
            overflow: "hidden",
            cursor: "pointer",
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
            <h3>🚀 Interstellar</h3>
            <p>Sci-fi adventure movie</p>
          </div>
        </div>

        {/* Movie 3 */}
        <div
          onClick={() =>
            window.open(
              "https://www.youtube.com/watch?v=YoHD9XEInc0",
              "_blank"
            )
          }
          style={{
            width: "250px",
            backgroundColor: "#1e293b",
            borderRadius: "10px",
            overflow: "hidden",
            cursor: "pointer",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1478720568477-152d9b164e26"
            style={{
              width: "100%",
              height: "160px",
              objectFit: "cover",
            }}
          />

          <div style={{ padding: "10px" }}>
            <h3>🦇 Batman</h3>
            <p>Dark superhero movie</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Movies;