import axios from "axios";

export const api = axios.create({
    // Em producao a API e entregue pelo mesmo ALB em /api. O .env local ainda
    // pode definir VITE_API_URL para apontar para uma API local.
    baseURL: import.meta.env.VITE_API_URL || "/api",
    // A autenticação é feita pelo cookie HTTP-only `authToken` definido pelo
    // back-end; sem isso o navegador não o envia em requisições cross-origin.
    withCredentials: true
})

// Se a sessão expirar (cookie inválido), limpa a sessão local.
// A tela que consome a API decide para onde redirecionar (ex.: /login).
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("taotenshin_usuario");
    }
    return Promise.reject(error);
  }
);
