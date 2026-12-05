import FloatingInput from "./FloatingInput";

function LoginForm({ form, errors, onChange, onSubmit, enviando = false }) {
  return (
    <form className="h-full flex flex-col items-center justify-center px-10" onSubmit={(e) => { e.preventDefault(); if (!enviando) onSubmit(); }}>
      <h1 className="font-heading text-4xl font-bold text-text-dark">Entrar</h1>
      <span className="text-sm text-gray-500 mt-2">
        Digite seu e-mail e senha para acessar
      </span>

      <div className="w-full mt-8 space-y-5">
        <FloatingInput name="emailLogin" label="E-mail" type="email" value={form.emailLogin} onChange={onChange} error={errors.emailLogin} />
        <FloatingInput name="senhaLogin" label="Senha" type="password" value={form.senhaLogin} onChange={onChange} error={errors.senhaLogin} />
      </div>

      <button type="submit" disabled={enviando} className="btn-login mt-9 disabled:opacity-60">
        {enviando ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}

export default LoginForm;
