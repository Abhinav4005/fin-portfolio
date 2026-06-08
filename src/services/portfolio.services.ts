import { PortfolioItem, PortfolioSummary } from "@/types/portfolio";

const portfolioData: PortfolioItem[] = [
    {
        symbol: "AAPL",
        qty: 10,
        avg: 150,
        price: 170,
    },
    {
        symbol: "TSLA",
        qty: 5,
        avg: 700,
        price: 650,
    },
];

export async function getPortfolio(): Promise<PortfolioItem[]>{
    return portfolioData;
};

export function calculateSummary(portfolio: PortfolioItem[]): PortfolioSummary {
    const totalInvestment = portfolio.reduce(
        (acc, stock) => acc + stock.qty * stock.avg,0
    );

    const currentValue = portfolio.reduce((acc, stock) => acc + stock.qty * stock.price, 0);

    return {
        totalInvestment,
        currentValue,
        profitLoss: currentValue - totalInvestment,
    };
}