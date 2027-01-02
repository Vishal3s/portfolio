import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import OffTheClock from "./pages/OffTheClock";

function App() {
  return (
    <div className="dark bg-black text-white min-h-screen">
      <Routes>
        <Route path="/off-the-clock" element={<OffTheClock />} />
        <Route path="/portfolio/off-the-clock" element={<OffTheClock />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </div>
  );
}

export default App;
