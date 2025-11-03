// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Weather from "./pages/Weather";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Weather />} />   {/* ✅ 기본 경로로도 표시 */}
        <Route path="/weather" element={<Weather />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
