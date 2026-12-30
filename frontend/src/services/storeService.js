import api from "./api";

const storeService = {
  products: () => api.get("/products").then((r) => r.data),
  placeOrder: (order) => api.post("/orders", order).then((r) => r.data),
  myOrders: () => api.get("/orders").then((r) => r.data),
  findOrder: (number, phone) => api.post("/orders/lookup", { number, phone }).then((r) => r.data),
  sendMessage: (message) => api.post("/messages", message).then((r) => r.data),
};

export default storeService;
