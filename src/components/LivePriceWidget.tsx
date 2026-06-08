"use client";

import { TickLog } from "./DashboardContainer";

interface LivePriceWidgetProps {
  tickLogs: TickLog[];
}

export default function LivePriceWidget({ tickLogs }: LivePriceWidgetProps) {
  return (
    <div className="flex-1 flex flex-col min-h-0">
      {tickLogs.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
          <div className="w-8 h-8 rounded-full border-2 border-teal-500/25 border-t-teal-400 animate-spin mb-4"></div>
          <p className="text-zinc-500 text-xs font-mono">
            Waiting for live feed data ticks...
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[360px] pr-1 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
          {tickLogs.map((log) => (
            <div
              key={log.id}
              className={`flex items-center justify-between border-l-2 p-2.5 rounded-r bg-zinc-900/40 text-xs font-mono transition-all duration-300 animate-slideIn ${
                log.direction === "up"
                  ? "border-emerald-500/60 bg-emerald-950/5"
                  : "border-red-500/60 bg-red-950/5"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-zinc-600 text-[10px]">
                  {log.timestamp.split(" ")[0]}
                </span>
                <span className="font-extrabold text-white">
                  {log.symbol}
                </span>
                <span className="text-zinc-400">
                  ticked to
                </span>
                <span className="font-semibold text-zinc-200">
                  ${log.price.toFixed(2)}
                </span>
              </div>
              
              <span
                className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                  log.direction === "up"
                    ? "bg-emerald-950 text-emerald-400 border border-emerald-900/50"
                    : "bg-red-950 text-red-400 border border-red-900/50"
                }`}
              >
                {log.change}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}