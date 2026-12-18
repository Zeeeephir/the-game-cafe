import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./Landing";
import Login from "./Login";
import Home from "./Home";
import Customer from "./Customer";
import QRPage from "./QRPage";
import CategoryManagement from "./CategoryManagement";
import MenuManagement from "./MenuManagement";

const USER_KEY = "game-cafe.local-user.v1";
function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(USER_KEY)) || null; } catch { return null; }
  });
  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);
  const handleLogout = () => setUser(null);
  return <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/table/:tableNumber" element={<Customer />} />
    <Route path="/qr" element={<QRPage />} />
    <Route path="/login" element={!user ? <Login onLogin={setUser} /> : <Navigate to="/home" replace />} />
    <Route path="/home" element={user ? <Home user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
    <Route path="/categories" element={user ? <CategoryManagement user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
    <Route path="/menu-management" element={user ? <MenuManagement user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
export default App;
