import { useState } from "react";
function Login({ onLogin }) {
  const [name, setName] = useState("");
  const login = () => {
    const displayName = name.trim();
    if (!displayName) { alert("Indique un nom pour ouvrir la session locale."); return; }
    onLogin({ email: displayName, role: "owner" });
  };
  return <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f4f6fb" }}>
    <div style={{ width: 360, maxWidth: "90vw", background: "#fff", padding: 30, borderRadius: 16, boxShadow: "0 5px 20px rgba(0,0,0,.1)" }}>
      <h2 style={{ textAlign: "center" }}>THE GAME CAFE</h2>
      <p style={{ textAlign: "center" }}>Mode local : aucune connexion ni compte requis.</p>
      <input autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && login()} placeholder="Votre nom" style={{ width: "100%", boxSizing: "border-box", padding: 10, marginTop: 20 }} />
      <button onClick={login} style={{ width: "100%", marginTop: 20, padding: 12, cursor: "pointer" }}>Continuer</button>
    </div>
  </div>;
}
export default Login;
