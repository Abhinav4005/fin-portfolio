import { PortfolioItem } from "@/types/portfolio";

export interface PriceTick {
  symbol: string;
  price: number;
  change: string;
  direction: "up" | "down" | "flat";
}

export function computeTicks(portfolio: PortfolioItem[]): {
  updated: PortfolioItem[];
  ticks: PriceTick[];
} {
  const ticks: PriceTick[] = [];

  const updated = portfolio.map((stock) => {
    const percentChange = (Math.random() * 3 - 1.5) / 100;
    const delta = stock.price * percentChange;
    const nextPrice = Number(Math.max(1, stock.price + delta).toFixed(2));

    let direction: "up" | "down" | "flat" = "flat";
    if (nextPrice > stock.price) direction = "up";
    else if (nextPrice < stock.price) direction = "down";

    if (direction !== "flat") {
      const diffPct = (((nextPrice - stock.price) / stock.price) * 100).toFixed(2);
      const sign = direction === "up" ? "+" : "";
      ticks.push({
        symbol: stock.symbol,
        price: nextPrice,
        change: `${sign}${diffPct}%`,
        direction,
      });
    }

    return { ...stock, price: nextPrice };
  });

  return { updated, ticks };
}
