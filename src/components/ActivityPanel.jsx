import { useEffect, useState } from "react";
import { eventBus } from "@/lib/eventBus";

export function ActivityPanel() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const unsubscribe = eventBus.subscribe((item) => {
      setLogs((prev) => [item, ...prev]);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="rounded-lg border p-4 dark:border-zinc-800">
      <h2 className="mb-2 font-bold">Atividade</h2>
      {logs.length === 0 ? (
        <p className="text-sm text-zinc-500">Sem atividades.</p>
      ) : (
        <ul className="space-y-1 text-xs">
          {logs.map((log) => (
            <li key={log.id}>• {log.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
