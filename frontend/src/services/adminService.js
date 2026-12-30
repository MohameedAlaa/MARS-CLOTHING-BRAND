import api from "./api";

const adminService = {
  orders: (status, skip = 0) =>
    api.get("/admin/orders", { params: { status: status || undefined, skip } }).then((r) => r.data),
  setStatus: (number, status) =>
    api.put(`/admin/orders/${number}/status`, { status }).then((r) => r.data),
  products: () => api.get("/admin/products").then((r) => r.data),
  editProduct: (id, edit) => api.put(`/admin/products/${id}`, edit).then((r) => r.data),
  messages: () => api.get("/admin/messages").then((r) => r.data),
};

export default adminService;
