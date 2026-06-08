import { PortfolioItem } from "@/types/portfolio";

interface PortfolioTableProps {
  portfolio: PortfolioItem[];
  directions?: Record<string, "up" | "down" | "flat">;
}

const companyNames: Record<string, string> = {
  AAPL: "Apple Inc.",
  TSLA: "Tesla Motors",
};

export default function PortfolioTable({
  portfolio,
  directions = {},
}: PortfolioTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-zinc-850 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <th className="px-5 py-4">Asset</th>
            <th className="px-5 py-4 text-right">Shares</th>
            <th className="px-5 py-4 text-right">Avg Cost</th>
            <th className="px-5 py-4 text-right">Market Price</th>
            <th className="px-5 py-4 text-right">Total Value</th>
            <th className="px-5 py-4 text-right">Profit / Loss</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-900 text-sm">
          {portfolio.map((stock) => {
            const profitLoss = (stock.price - stock.avg) * stock.qty;
            const totalValue = stock.price * stock.qty;
            const direction = directions[stock.symbol] || "flat";

            let priceClass = "text-zinc-200 transition-all duration-700 rounded px-2 py-1 ";
            if (direction === "up") {
              priceClass += "bg-emerald-500/20 text-emerald-400 font-bold scale-[1.02] shadow-sm shadow-emerald-500/10";
            } else if (direction === "down") {
              priceClass += "bg-red-500/20 text-red-400 font-bold scale-[1.02] shadow-sm shadow-red-500/10";
            } else {
              priceClass += "bg-transparent";
            }

            return (
              <tr
                key={stock.symbol}
                className="hover:bg-zinc-900/30 transition duration-150"
              >
                <td className="px-5 py-4">
                  <div className="flex flex-col">
                    <span className="font-extrabold text-white text-base tracking-tight">{stock.symbol}</span>
                    <span className="text-zinc-500 text-xs">{companyNames[stock.symbol] || "Crypto/Equity"}</span>
                  </div>
                </td>

                <td className="px-5 py-4 text-right font-mono text-zinc-300">
                  {stock.qty}
                </td>

                <td className="px-5 py-4 text-right font-mono text-zinc-300">
                  ${stock.avg.toFixed(2)}
                </td>

                <td className="px-5 py-4 text-right font-mono">
                  <span className={priceClass}>
                    ${stock.price.toFixed(2)}
                  </span>
                </td>

                <td className="px-5 py-4 text-right font-mono text-white font-semibold">
                  ${totalValue.toFixed(2)}
                </td>

                <td className="px-5 py-4 text-right font-mono">
                  <div className="flex flex-col items-end">
                    <span className={`font-bold ${profitLoss >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {profitLoss >= 0 ? "+" : ""}${profitLoss.toFixed(2)}
                    </span>
                    <span className={`text-[10px] ${profitLoss >= 0 ? "text-emerald-500/70" : "text-red-500/70"}`}>
                      {profitLoss >= 0 ? "▲" : "▼"} {(((stock.price - stock.avg) / stock.avg) * 100).toFixed(2)}%
                    </span>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}