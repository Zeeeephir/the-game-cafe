import { useState } from "react";
function Login({ onLogin }) {
  const [name, setName] = useState("");
  const login = () => { const value = name.trim(); if (!value) { alert("Entre un nom pour continuer."); return; } onLogin({ email: value, role: "owner" }); };
  return <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f4f6fb" }}><div style={{ width: 360, maxWidth: "90%", background: "#fff", padding: 30, borderRadius: 16, boxShadow: "0 5px 20px rgba(0,0,0,.1)" }}><h2 style={{ textAlign: "center" }}>THE GAME CAFE</h2><p style={{ textAlign: "center" }}>Mode local : aucun compte ni connexion Internet requis.</p><input type="text" placeholder="Ton nom" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && login()} style={{ width: "100%", padding: 10, marginTop: 20, boxSizing: "border-box" }} /><button onClick={login} style={{ width: "100%", marginTop: 20, padding: 12, cursor: "pointer" }}>Continuer</button></div></div>;
}
export default Login;
