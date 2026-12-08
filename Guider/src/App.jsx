import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import Login from './pages/auth/Login.jsx'
import Signup from './pages/auth/Signup.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'
import Explore from "./pages/Explore/Explore.jsx";

// Route table: only the three pages that are built so far.
// The app opens on the login page, as agreed for the team project.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/explore" element={<Explore />} />
      {/* any other address goes back home instead of showing a blank page */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}
