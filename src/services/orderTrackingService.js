import { readOrders, subscribeLocal } from "./localStore";
export function subscribeToSessionOrders(sessionId, callback) {
  const update = () => callback(readOrders().filter((order) => order.sessionId === sessionId));
  update();
  return subscribeLocal(update);
}
