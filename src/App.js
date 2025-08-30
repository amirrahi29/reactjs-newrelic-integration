import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Home from "./Home";
import Btn2Page from "./Btn2Page";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/btn2" element={<Btn2Page />} />
      </Routes>
    </Router>
  );
};

export default App;