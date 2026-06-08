"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import { PortfolioItem, PortfolioSummary } from "@/types/portfolio";
import { PriceTick } from "@/lib/priceEngine";
import { calculateSummary } from "@/services/portfolio.services";
import PortfolioTable from "./PortfolioTable";
import LivePriceWidget from "./LivePriceWidget";

interface DashboardContainerProps {
  initialPortfolio: PortfolioItem[];
}

export interface TickLog {
  id: string;
  timestamp: string;
  symbol: string;
  price: number;
  change: string;
  direction: "up" | "down" | "flat";
}

export default function DashboardContainer({
  initialPortfolio,
}: DashboardContainerProps) {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(initialPortfolio);
  const [directions, setDirections] = useState<Record<string, "up" | "down" | "flat">>({});
  const [tickLogs, setTickLogs] = useState<TickLog[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [connectionMode, setConnectionMode] = useState<"socket" | "polling">("socket");

  useEffect(() => {
    const hasActiveDirections = Object.values(directions).some((d) => d !== "flat");
    if (!hasActiveDirections) return;

    const timer = setTimeout(() => {
      setDirections((prev) => {
        const reset: Record<string, "up" | "down" | "flat"> = {};
        Object.keys(prev).forEach((key) => { reset[key] = "flat"; });
        return reset;
      });
    }, 800);

    return () => clearTimeout(timer);
  }, [directions]);

  const applyTicks = useCallback((ticks: PriceTick[]) => {
    if (ticks.length === 0) return;

    const newDirections: Record<string, "up" | "down" | "flat"> = {};
    const newLogs: TickLog[] = [];

    ticks.forEach((tick) => {
      newDirections[tick.symbol] = tick.direction;
      newLogs.push({
        id: `${tick.symbol}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        timestamp: new Date().toLocaleTimeString(),
        symbol: tick.symbol,
        price: tick.price,
        change: tick.change,
        direction: tick.direction,
      });
    });

    setDirections(newDirections);
    setPortfolio((prev) =>
      prev.map((stock) => {
        const tick = ticks.find((t) => t.symbol === stock.symbol);
        return tick ? { ...stock, price: tick.price } : stock;
      })
    );
    setTickLogs((prev) => [...newLogs, ...prev].slice(0, 20));
  }, []);

  useEffect(() => {
    let socket: Socket | null = null;
    let fallbackInterval: ReturnType<typeof setInterval> | null = null;

    const connectSocket = () => {
      socket = io({ path: "/api/socket", transports: ["websocket"] });

      socket.on("portfolio-snapshot", (data: PortfolioItem[]) => {
        setPortfolio(data);
        setConnectionMode("socket");
      });

      socket.on("price-tick", (ticks: PriceTick[]) => {
        if (!isPaused) applyTicks(ticks);
      });

      socket.on("connect_error", () => {
        setConnectionMode("polling");
        socket?.disconnect();
        startPollingFallback();
      });
    };

    const startPollingFallback = () => {
      fallbackInterval = setInterval(() => {
        if (isPaused) return;
        setPortfolio((prev) => {
          const newDirections: Record<string, "up" | "down" | "flat"> = {};
          const newLogs: TickLog[] = [];
          const updated = prev.map((stock) => {
            const percentChange = (Math.random() * 3 - 1.5) / 100;
            const delta = stock.price * percentChange;
            const nextPrice = Number(Math.max(1, stock.price + delta).toFixed(2));
            let direction: "up" | "down" | "flat" = "flat";
            if (nextPrice > stock.price) direction = "up";
            else if (nextPrice < stock.price) direction = "down";
            newDirections[stock.symbol] = direction;
            if (direction !== "flat") {
              const diffPct = (((nextPrice - stock.price) / stock.price) * 100).toFixed(2);
              const sign = direction === "up" ? "+" : "";
              newLogs.push({
                id: `${stock.symbol}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
                timestamp: new Date().toLocaleTimeString(),
                symbol: stock.symbol,
                price: nextPrice,
                change: `${sign}${diffPct}%`,
                direction,
              });
            }
            return { ...stock, price: nextPrice };
          });
          setDirections(newDirections);
          setTickLogs((prevLogs) => [...newLogs, ...prevLogs].slice(0, 20));
          return updated;
        });
      }, 2500);
    };

    connectSocket();

    return () => {
      socket?.disconnect();
      if (fallbackInterval) clearInterval(fallbackInterval);
    };
  }, [isPaused, applyTicks]);

  const summary: PortfolioSummary = useMemo(
    () => calculateSummary(portfolio),
    [portfolio]
  );

  const totalInvested = summary.totalInvestment;
  const plPercent = totalInvested > 0 ? (summary.profitLoss / totalInvested) * 100 : 0;

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-linear-to-r from-zinc-950 to-zinc-900 border border-zinc-800/80 p-6 rounded-2xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Portfolio Dashboard
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Real-time analytics and asset performance
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
            connectionMode === "socket"
              ? "bg-teal-500/10 border-teal-500/25 text-teal-400"
              : "bg-amber-500/10 border-amber-500/25 text-amber-400"
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${connectionMode === "socket" ? "bg-teal-400" : "bg-amber-400"}`}></span>
            {connectionMode === "socket" ? "WebSocket" : "Polling"}
          </span>

          <button
            onClick={() => setIsPaused(!isPaused)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition duration-200 cursor-pointer ${
              isPaused
                ? "bg-teal-500 text-black hover:bg-teal-400"
                : "bg-zinc-800 border border-zinc-700 text-zinc-300 hover:bg-zinc-750"
            }`}
          >
            {isPaused ? "▶ Resume Feed" : "⏸ Pause Feed"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative overflow-hidden bg-zinc-950/60 border border-zinc-800/80 p-6 rounded-xl shadow-lg">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Total Investment
          </div>
          <div className="text-3xl font-extrabold text-white mt-2 font-mono">
            ${totalInvested.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-xs text-zinc-400 mt-2">
            Initial cost basis
          </div>
        </div>

        <div className="relative overflow-hidden bg-zinc-950/60 border border-zinc-800/80 p-6 rounded-xl shadow-lg">
          {!isPaused && (
            <span className="absolute top-4 right-4 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
          )}
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Current Value
          </div>
          <div className="text-3xl font-extrabold text-white mt-2 font-mono">
            ${summary.currentValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-xs text-zinc-400 mt-2 flex items-center gap-1">
            <span>Live valuation</span>
            <span className="font-semibold text-teal-400">updating</span>
          </div>
        </div>

        <div className={`relative overflow-hidden border p-6 rounded-xl shadow-lg transition-colors duration-500 ${
          summary.profitLoss >= 0
            ? "bg-emerald-950/20 border-emerald-900/60"
            : "bg-red-950/20 border-red-900/60"
        }`}>
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Total Profit / Loss
          </div>
          <div className={`text-3xl font-extrabold mt-2 font-mono ${
            summary.profitLoss >= 0 ? "text-emerald-400" : "text-red-400"
          }`}>
            {summary.profitLoss >= 0 ? "+" : ""}${summary.profitLoss.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className={`text-xs font-bold mt-2 flex items-center gap-1 ${
            summary.profitLoss >= 0 ? "text-emerald-500" : "text-red-500"
          }`}>
            {summary.profitLoss >= 0 ? "▲" : "▼"} {plPercent.toFixed(2)}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-zinc-950/45 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-lg">
            <div className="p-5 border-b border-zinc-800/80">
              <h3 className="text-lg font-bold text-white">Your Holdings</h3>
              <p className="text-xs text-zinc-400">Assets in your secure wallet</p>
            </div>
            <PortfolioTable portfolio={portfolio} directions={directions} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-zinc-950/45 border border-zinc-800/80 rounded-2xl p-5 shadow-lg flex flex-col h-full max-h-[500px]">
            <div className="pb-4 border-b border-zinc-800/80 mb-4">
              <h3 className="text-lg font-bold text-white">Live Activity</h3>
              <p className="text-xs text-zinc-400">Recent price adjustments</p>
            </div>
            <LivePriceWidget tickLogs={tickLogs} />
          </div>
        </div>
      </div>
    </div>
  );
}
