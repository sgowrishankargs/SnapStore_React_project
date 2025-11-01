import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Ranga from "./Components/Ranga_stores/Ranga";
import Vetrivelan from "./Components/Vetrivelan_stores/Vetrivelan";
import Grace from "./Components/Grace_supermarket/Grace";
import Senthil from "./Components/Senthil_department_stores/Senthil";
import Ram from "./Components/Ram_stores/Ram";
import Lakshmi from "./Components/Lakshmi_stores/Lakshmi";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/ranga" element={<Ranga />} />
        <Route path="/vetrivelan" element={<Vetrivelan />} />
        <Route path="/grace" element={<Grace />} />
        <Route path="/senthil" element={<Senthil />} />
        <Route path="/ram" element={<Ram />} />
        <Route path="/lakshmi" element={<Lakshmi />} />
        {/* Optional: redirect root to login */}
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
