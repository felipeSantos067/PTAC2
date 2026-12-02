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
      setError("Coloque um e-mail válido.");
      return;
    }

    setError("");
    setOk(true);
    setEmail("");
    eventBus.emit(`Reserva pedida por ${clean}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-2.5 rounded border border-neutral-300 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-900"
    >
      <h2 className="border-b border-neutral-200 pb-1.5 font-bold dark:border-neutral-800">
        Reservar por E-mail
      </h2>
      <input
        type="text"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError("");
          setOk(false);
        }}
        placeholder="seu.email@exemplo.com"
        className="w-full rounded border border-neutral-300 px-3 py-1.5 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-neutral-700 dark:bg-neutral-800"
      />
      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
      {ok && <p className="text-xs text-emerald-600 dark:text-emerald-400">Reserva feita com sucesso!</p>}
      <Button type="submit" className="w-full cursor-pointer">
        Reservar
      </Button>
    </form>
  );
}
