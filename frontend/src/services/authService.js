import api from "./api";

const authService = {
  login: (credentials) => api.post("/auth/login", credentials).then((r) => r.data),
  register: (details) => api.post("/auth/register", details).then((r) => r.data),
  getMe: () => api.get("/auth/me").then((r) => r.data),
};

export default authService;
