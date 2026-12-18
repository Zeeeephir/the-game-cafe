import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./Landing";
import Login from "./Login";
import Home from "./Home";
import Customer from "./Customer";
import QRPage from "./QRPage";
import CategoryManagement from "./CategoryManagement";
import MenuManagement from "./MenuManagement";
function App() {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("game-cafe.local-user") || "null"); } catch { return null; } });
  const handleLogin = (value) => { localStorage.setItem("game-cafe.local-user", JSON.stringify(value)); setUser(value); };
  const handleLogout = () => { localStorage.removeItem("game-cafe.local-user"); setUser(null); };
  return <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/table/:tableNumber" element={<Customer />} />
    <Route path="/qr" element={<QRPage />} />
    <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/home" replace />} />
    <Route path="/home" element={user ? <Home user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
    <Route path="/categories" element={user ? <CategoryManagement user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
    <Route path="/menu-management" element={user ? <MenuManagement user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
export default App;
