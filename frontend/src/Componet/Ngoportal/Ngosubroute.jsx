import React from "react";
import { Routes, Route } from "react-router-dom";
import Ngonavbar from "./Ngonavbar";
import Ngodashboard from "./Ngodashboard";
import Availablefood from "./Availablefood";
import Acceptedfood from "./Acceptedfood";

function Ngosubroute() {
  return (
    <div>
      <Ngonavbar />
      <Routes>
        <Route path="ngodashboard" element={<Ngodashboard />} />
        <Route path="availablefood" element={<Availablefood />} />
        <Route path="acceptedfood" element={<Acceptedfood />} />
      </Routes>
    </div>
  );
}

export default Ngosubroute;

