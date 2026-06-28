import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./pages/nadun/Navbar.jsx";
import Nadun from "./pages/nadun/Home.jsx";

import Project1 from "./pages/nadun/Project1.jsx";
import Project2 from "./pages/nadun/Project2.jsx";
import Project3 from "./pages/nadun/Project3.jsx";
import Project4 from "./pages/nadun/Project4.jsx";
import Project5 from "./pages/nadun/Project5.jsx";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Nadun />} />
        <Route path="/Project1" element={<Project1 />} />
        <Route path="/Project2" element={<Project2 />} />
        <Route path="/Project3" element={<Project3 />} />
        <Route path="/Project4" element={<Project4 />} />
        <Route path="/Project5" element={<Project5 />} />
      </Routes>
    </>
  );
}

export default App;