const KEY = "game-cafe.sessions.v1";
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
const write = (items) => { localStorage.setItem(KEY, JSON.stringify(items)); };
export async function getOrCreateActiveSession(tableNumber) {
  const sessions = read();
  let session = sessions.find((item) => Number(item.tableNumber) === Number(tableNumber) && item.active);
  if (!session) { session = { id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}`, tableNumber: Number(tableNumber), active: true, createdAt: new Date().toISOString() }; write([...sessions, session]); }
  return session.id;
}
export async function closeSessionIfNoActiveOrders(sessionId) {
  const { readOrders } = await import("./localStore");
  if (readOrders().some((order) => order.sessionId === sessionId && ["กำลังทำ", "เสร็จแล้ว"].includes(order.status))) return;
  write(read().map((session) => session.id === sessionId ? { ...session, active: false, closedAt: new Date().toISOString() } : session));
}
