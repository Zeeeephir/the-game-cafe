import { addOrder } from "./localStore";
export async function createOrder({ tableNumber, sessionId, items, total }) { return { id: addOrder({ tableNumber, sessionId, items, total, status: "กำลังทำ", paymentStatus: "unavailable", source: "customer" }).id }; }
export async function updateOrder(id, fields) { const { readOrders, saveOrders } = await import("./localStore"); const orders = readOrders(); const index = orders.findIndex((order) => order.id === id); if (index < 0) throw new Error("Commande introuvable."); orders[index] = { ...orders[index], ...fields }; saveOrders(orders); return orders[index]; }
export async function deleteOrder(id) { const { readOrders, saveOrders } = await import("./localStore"); saveOrders(readOrders().filter((order) => order.id !== id)); }
