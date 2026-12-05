import { api } from "../provider/api";

const USUARIO_KEY = "taotenshin_usuario";

/**
 * POST /usuarios/login — autentica e guarda os dados do usuário
 * (retornados pelo schema "Usuário - Token": usuarioId, nome, email, clienteId,
 * funcionarioId, tipo, cargo, permissoes) no localStorage.
 *
 * A sessão é mantida pelo cookie HTTP-only `authToken` definido pelo back-end;
 * como `withCredentials: true` já é enviado em toda requisição (ver
 * src/provider/api.js), nenhuma cópia do JWT é guardada no cliente.
 */
export async function login(email, senha) {
  const { data } = await api.post("/usuarios/login", { email, senha });
  localStorage.setItem(USUARIO_KEY, JSON.stringify(data));
  return data;
}

/** POST /usuarios — cria um novo usuário (cliente). */
export async function cadastrar(payload) {
  const { data } = await api.post("/usuarios", payload);
  return data;
}

/** POST /usuarios/logout — remove o cookie no back-end e limpa a sessão local. */
export async function logout() {
  try {
    await api.post("/usuarios/logout");
  } finally {
    localStorage.removeItem(USUARIO_KEY);
  }
}

/** Lê a sessão salva no login, sem chamar a API. */
export function getUsuarioLogado() {
  const raw = localStorage.getItem(USUARIO_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function isAutenticado() {
  return !!getUsuarioLogado();
}

export function temPermissao(permissaoRequerida) {
  const usuario = getUsuarioLogado();
  if (!usuario) return false;
  const perms = usuario.permissoes || [];
  
  // Se tiver Acesso total, libera tudo
  const temAcessoTotal = perms.some(p => 
    (p.nome || "").toLowerCase().includes("acesso total") ||
    (p.nome || "").toLowerCase().includes("crud_usuario")
  );
  if (temAcessoTotal) return true;

  if (!permissaoRequerida) return true;

  return perms.some(p => {
    const nome = (p.nome || "").toLowerCase();
    const req = (permissaoRequerida || "").toLowerCase();
    return nome.includes(req) || req.includes(nome);
  });
}

