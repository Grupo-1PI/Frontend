import { useState } from "react";
import {
  Briefcase,
  ClipboardList,
  DatabaseBackup,
  DoorOpen,
  HelpCircle,
  LoaderCircle,
  Star,
  Users,
} from "lucide-react";
import { api } from "../provider/api";
import { alerta } from "../utils/alerta";
import { getUsuarioLogado, logout, temPermissao } from "../services/auth";
import { useNavigate } from "react-router-dom";
import AgendaHeader from "../components/AgendaHeader";
import {
  podeGerenciarCargos,
  podeGerenciarFuncionarios,
  podeGerenciarEspecialidades,
  podeGerenciarSalas,
  podeGerenciarServicos,
  podeGerenciarAgendamentos,
} from "../services/permissoes";

export function GerenciamentoHub() {
  const navigate = useNavigate();
  const usuario = getUsuarioLogado();
  const [backupCarregando, setBackupCarregando] = useState(false);

  const executarBackup = async () => {
    const confirmado = await alerta.confirmar(
      "Deseja iniciar o backup manual do banco de dados?",
      { textoConfirmar: "Iniciar backup" }
    );
    if (!confirmado) return;

    try {
      setBackupCarregando(true);
      await api.post("/backup/rotina");
      alerta.sucesso("Backup iniciado com sucesso!");
    } catch (erro) {
      alerta.erro(
        erro.response?.data?.mensagem || "Não foi possível executar o backup."
      );
    } finally {
      setBackupCarregando(false);
    }
  };

  // Cada card só aparece para quem tem acesso à tela correspondente.
  const cards = [
    { title: "Cargos", path: "/gerenciamento/cargos", icon: Briefcase, mostrar: podeGerenciarCargos() },
    { title: "Funcionários", path: "/gerenciamento/funcionarios", icon: Users, mostrar: podeGerenciarFuncionarios() },
    { title: "Especialidades", path: "/gerenciamento/especialidades", icon: Star, mostrar: podeGerenciarEspecialidades() },
    { title: "Salas", path: "/gerenciamento/salas", icon: DoorOpen, mostrar: podeGerenciarSalas() },
    { title: "Serviços", path: "/gerenciamento/servicos", icon: ClipboardList, mostrar: podeGerenciarServicos() },
    { title: "Recomendação Dinâmica", path: "/gerenciamento/triagem", icon: HelpCircle, mostrar: podeGerenciarAgendamentos() },
  ].filter((card) => card.mostrar);

  return (
    <div className="min-h-screen bg-[#F5F0E6]">
      <AgendaHeader nome={usuario?.nome ?? "Gestão"} subtitulo="Painel Administrativo" showNav={true} onSair={async () => { await logout(); navigate("/login"); }} />

      <div className="mx-auto max-w-5xl px-5 pb-20 pt-10">
        <h1 className="font-heading text-4xl font-bold text-[#333E33]">Gerenciamento</h1>
        <p className="text-sm text-gray-500 mt-1 mb-8">Gerencie sua clínica de maneira eficiente</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.path}
                type="button"
                onClick={() => navigate(card.path)}
                className="group flex flex-col justify-between h-48 rounded-[24px] bg-[#333E33] p-6 text-left text-white shadow-lg transition hover:bg-[#252E25]"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <Icon size={24} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xl font-semibold">{card.title}</span>
                  <span className="text-lg transition transform group-hover:translate-x-1">→</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      {temPermissao("GERENCIAR_BACKUP") && (
        <button
          type="button"
          onClick={executarBackup}
          disabled={backupCarregando}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-[#333E33] px-6 py-4 text-white shadow-xl transition hover:bg-[#252E25] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {backupCarregando ? (
            <LoaderCircle size={22} className="animate-spin" />
          ) : (
            <DatabaseBackup size={22} />
          )}

          <span className="font-semibold">
            {backupCarregando ? "Executando backup..." : "Backup manual"}
          </span>
        </button>
      )}
    </div>
  );
}

export default GerenciamentoHub;
