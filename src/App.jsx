import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ViewPlacements from "./pages/ViewPlacements";
import TestConnection from "./pages/TestConnection";
import EditPlacement from "./pages/EditPlacement";


export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark px-3">
        <Link className="navbar-brand" to="/">
          Placement Service
        </Link>
        <Link className="btn btn-light btn-sm" to="/test">
          Test API
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<ViewPlacements />} />
        <Route path="/test" element={<TestConnection />} />
        <Route path="/edit/:id" element={<EditPlacement />} />

      </Routes>
    </BrowserRouter>
  );
}


