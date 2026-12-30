import api from "./api";

const adminService = {
  getOrders: async (params) => (await api.get("/admin/orders", { params })).data,
  setStatus: async (number, status) =>
    (await api.put(`/admin/orders/${number}/status`, { status })).data,
  getProducts: async () => (await api.get("/admin/products")).data,
  /** @param {{ price: number, active: boolean, stock: Record<number, number> }} change */
  editProduct: async (id, change) => (await api.put(`/admin/products/${id}`, change)).data,
  getMessages: async () => (await api.get("/admin/messages")).data,
};

export default adminService;
