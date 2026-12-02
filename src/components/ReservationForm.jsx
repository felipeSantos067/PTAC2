import { useState } from "react";
import { Button } from "@/components/ui/button";
import { eventBus } from "@/lib/eventBus";

export function ReservationForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const clean = email.trim();

    if (!clean) {
      setError("Digite seu e-mail para continuar.");
      return;
    }

    const at = clean.indexOf("@");
    const dot = clean.indexOf(".", at);
    if (at <= 0 || dot <= at + 1 || dot === clean.length - 1) {
      setError("E-mail inválido.");
      return;
    }

    setError("");
    setOk(true);
    setEmail("");
    eventBus.emit(`Reserva registrada para ${clean}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="font-bold text-slate-900 dark:text-slate-100">Reserva por E-mail</h2>
      <input
        type="text"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError("");
          setOk(false);
        }}
        placeholder="seu@email.com"
        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-800"
      />
      {error && <p className="text-xs font-medium text-rose-500">{error}</p>}
      {ok && <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Reserva confirmada!</p>}
      <Button type="submit" className="w-full cursor-pointer">
        Reservar
      </Button>
    </form>
  );
}
