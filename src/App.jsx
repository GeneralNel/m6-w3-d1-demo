import React, { useState } from "react";
import BarChart from "./bar-chart/BarChart";
import SphereApp from "./sphere/SphereApp";
import TreeApp from "./tree/TreeApp";
import "./App.css";

const demos = [
  { id: "bar-chart", label: "Animated Bar Chart" },
  { id: "sphere", label: "Sphere of Spheres" },
  { id: "tree", label: "Collapsible Tree" },
];

function App() {
  const [activeDemo, setActiveDemo] = useState("bar-chart");

  return (
    <div className="app">
      <nav className="app-nav">
        {demos.map((demo) => (
          <button
            key={demo.id}
            className={`nav-btn ${activeDemo === demo.id ? "active" : ""}`}
            onClick={() => setActiveDemo(demo.id)}
          >
            {demo.label}
          </button>
        ))}
      </nav>

      <div className={`demo-container ${activeDemo === "sphere" ? "sphere-mode" : ""}`}>
        {activeDemo === "bar-chart" && <BarChart />}
        {activeDemo === "sphere" && <SphereApp />}
        {activeDemo === "tree" && <TreeApp />}
      </div>
    </div>
  );
}

export default App;
