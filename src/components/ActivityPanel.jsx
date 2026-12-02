import { useEffect, useState } from "react";
import { eventBus } from "@/lib/eventBus";

export function ActivityPanel() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const unsubscribe = eventBus.subscribe((item) => {
      setLogs((prev) => [item, ...prev].slice(0, 6));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="rounded border border-neutral-300 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-900">
      <h2 className="mb-2 border-b border-neutral-200 pb-1.5 font-bold dark:border-neutral-800">
        Registro de Ações
      </h2>
      {logs.length === 0 ? (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">Nenhuma atividade ainda.</p>
      ) : (
        <ul className="space-y-1 text-xs text-neutral-700 dark:text-neutral-300">
          {logs.map((log) => (
            <li key={log.id} className="rounded bg-neutral-100 px-2 py-1 dark:bg-neutral-800">
              {log.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
