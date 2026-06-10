import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Login from "./Registrar/Login";
import Dashboard from "./Dashboard/Dashboard";
// import Apply from "./pages/Apply";
import Track from "./Registrar/Track";
import AdminDashboard from "./Dashboard/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        {/* <Route path="/apply" element={<Apply />} /> */}

        <Route path="/track" element={<Track />} />

        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
