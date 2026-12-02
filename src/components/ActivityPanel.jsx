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
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-2 font-bold text-slate-900 dark:text-slate-100">Atividade</h2>
      {logs.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">Sem atividades recentes.</p>
      ) : (
        <ul className="space-y-1.5 text-xs">
          {logs.map((log) => (
            <li
              key={log.id}
              className="rounded-md bg-slate-50 px-2.5 py-1.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {log.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
