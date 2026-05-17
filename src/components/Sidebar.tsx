import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        backgroundColor: "#020617",
        color: "white",
        padding: "20px",
        position: "fixed",
        left: "0",
        top: "0",
      }}
    >
      <h1
        style={{
          marginBottom: "40px",
        }}
      >
        🚀 StreamSphere
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          🏠 Home
        </Link>

        <Link
          to="/live"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          🔴 Live
        </Link>

        <Link
          to="/movies"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          🎬 Movies
        </Link>

        <Link
          to="/login"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          🔐 Login
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;