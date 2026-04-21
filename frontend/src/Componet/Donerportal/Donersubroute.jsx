
import React from "react";
import Donernavabar from "./Donernavabar";
import { Route, Routes } from "react-router-dom";
import DonerRegFood from "./DonerRegFood";
import Search from "./Search";
import Donerfood from "./Donerfood";
import DonerDashboard from "./DonerDashboard";

function Donersubroute() {
  return (
    <div className="flex">
      <div>
        <Donernavabar />
      </div>
      <div className="flex-grow">
        <Routes>
          {/* Fixed typo: donardashboard → donerdashboard */}
          <Route
            path="/donernavabar/donerdashboard"
            element={<DonerDashboard />}
          />
          <Route
            path="/donernavabar/requests"
            element={<DonerRegFood />}
          />
          <Route
            path="/donernavabar/search"
            element={<Search />}
          />
          <Route
            path="/donernavabar/donerfood"
            element={<Donerfood />}
          />
          {/* Default route */}
          <Route
            path="*"
            element={<DonerDashboard />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default Donersubroute;

