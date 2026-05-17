import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Home from "./pages/Home";
import Live from "./pages/Live";
import Movies from "./pages/Movies";
import Login from "./pages/Login";
import Player from "./pages/Player";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          backgroundColor: "#0f172a",
          minHeight: "100vh",
          color: "white",
          padding: "20px",
          fontFamily: "Arial",
        }}
      >
        {/* Navbar */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "40px",
          }}
        >
          <h1>StreamSphere 🚀</h1>

          <div
            style={{
              display: "flex",
              gap: "20px",
            }}
          >
            <Link
              to="/"
              style={{ color: "white", textDecoration: "none" }}
            >
              Home
            </Link>

            <Link
              to="/live"
              style={{ color: "white", textDecoration: "none" }}
            >
              Live
            </Link>

            <Link
              to="/movies"
              style={{ color: "white", textDecoration: "none" }}
            >
              Movies
            </Link>

            <Link
              to="/login"
              style={{ color: "white", textDecoration: "none" }}
            >
              Login
            </Link>
          </div>
        </nav>

        {/* Pages */}
        <Sidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/live" element={<Live />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/login" element={<Login />} />
          <Route path="/player" element={<Player />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;