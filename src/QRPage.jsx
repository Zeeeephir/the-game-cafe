import "./App.css";
import QRCode from "react-qr-code";

export default function QRPage() {
  const tables = Array.from({ length: 10 }, (_, i) => i + 1);
  const address = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? `${window.location.protocol}//${window.location.hostname}:5173`
    : window.location.origin;

  return (
    <div className="container">
      <h1 className="title">QR Code โต๊ะทั้งหมด</h1>
      <p className="report-card">โหมดเครื่องเดียว: เปิด QR จากเบราว์เซอร์เครื่องนี้เท่านั้น โทรศัพท์เครื่องอื่นจะไม่เห็นข้อมูลที่เก็บในเครื่อง</p>
      <div style={{ textAlign: "center", marginBottom: 25 }}><button className="btn" onClick={() => window.print()}>🖨 พิมพ์ QR ทั้งหมด</button></div>
      <div className="menu-grid">
        {tables.map((table) => (
          <div key={table} className="menu-card">
            <h2>โต๊ะ {table}</h2>
            <div style={{ background: "#fff", padding: 12, borderRadius: 12, display: "inline-block", marginTop: 10 }}>
              <QRCode value={`${address}/table/${table}`} size={180} />
            </div>
            <p>สแกนเพื่อสั่งอาหารบนเครื่องนี้</p>
            <p style={{ fontSize: 12, wordBreak: "break-all" }}>{`${address}/table/${table}`}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
