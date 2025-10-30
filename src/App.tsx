import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import ThreeCat from "./Cat"
import ThreeFiberDemo from "./CubeDemo"

export default function App() {
  return (
    <Router>
      <div style={{ padding: "12px", textAlign: "center",width:"100vw" }}>
        <nav style={{ marginBottom: "12px" }}>
          <Link to="/cat" style={{ marginRight: "16px" }}>🐈 Cat</Link>
          <Link to="/cube">🧊 Cube</Link>
        </nav>

        <Routes>
          <Route path="/cat" element={<ThreeCat />} />
          <Route path="/cube" element={<ThreeFiberDemo />} />
          <Route path="*" element={<ThreeCat />} />
        </Routes>
      </div>
    </Router>
  )
}
