import { readOrders, readSessions, saveSessions } from "./localStore";
export async function getOrCreateActiveSession(tableNumber) {
  const sessions = readSessions();
  const active = sessions.find((session) => session.tableNumber === Number(tableNumber) && session.active);
  if (active) return active.id;
  const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  sessions.push({ id, tableNumber: Number(tableNumber), active: true, createdAt: new Date().toISOString(), closedAt: null });
  saveSessions(sessions);
  return id;
}
export async function closeSessionIfNoActiveOrders(sessionId) {
  const hasActiveOrder = readOrders().some((order) => order.sessionId === sessionId && (order.status === "กำลังทำ" || order.status === "เสร็จแล้ว"));
  if (hasActiveOrder) return;
  saveSessions(readSessions().map((session) => session.id === sessionId ? { ...session, active: false, closedAt: new Date().toISOString() } : session));
}
