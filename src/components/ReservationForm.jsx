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
    <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border p-4 dark:border-zinc-800">
      <h2 className="font-bold">Reserva por E-mail</h2>
      <input
        type="text"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError("");
          setOk(false);
        }}
        placeholder="seu@email.com"
        className="w-full rounded border p-2 text-sm focus:outline-none focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900"
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
      {ok && <p className="text-xs text-green-600">Reserva confirmada!</p>}
      <Button type="submit" className="w-full">Reservar</Button>
    </form>
  );
}
