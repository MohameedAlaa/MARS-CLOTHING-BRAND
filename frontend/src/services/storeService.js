import api from "./api";

const storeService = {
  /** @param {{ department?: string, layer?: string, q?: string, sort?: string }} params */
  getProducts: async (params) => (await api.get("/products", { params })).data,
  getProduct: async (slug) => (await api.get(`/products/${encodeURIComponent(slug)}`)).data,
  placeOrder: async (order) => (await api.post("/orders", order)).data,
  getMyOrders: async () => (await api.get("/orders")).data,
  findOrder: async (number, phone) => (await api.post("/orders/lookup", { number, phone })).data,
  sendMessage: async (message) => (await api.post("/messages", message)).data,
};

export default storeService;
