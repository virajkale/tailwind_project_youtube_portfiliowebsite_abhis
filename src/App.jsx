import React from "react";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
const App = () => {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
};

export default App;
