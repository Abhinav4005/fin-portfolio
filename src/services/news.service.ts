import { NewsArticle } from "@/types/news";

const newsData: NewsArticle[] = [
  {
    id: "1",
    title: "Market hits all-time high",
    summary:
      "Major indexes hit record highs today as industrial equities surged, buoyed by optimistic inflation projections and steady rate cut forecasts from central banks.",
    category: "Macro Economy",
    author: "Sarah Jenkins",
    readTime: "3 min read",
    publishedAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
  },
  {
    id: "2",
    title: "Tech stocks rally continues",
    summary:
      "Large-cap semiconductor and software developers continue their upward momentum. Analyst sentiment remains highly bullish on AI enterprise software adoption.",
    category: "Tech Sector",
    author: "David Kovacs",
    readTime: "5 min read",
    publishedAt: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
  },
  {
    id: "3",
    title: "Fed signals pause on rate hikes",
    summary:
      "Federal Reserve officials indicated a potential pause in interest rate increases, citing cooling inflation data and stabilizing labor market conditions.",
    category: "Macro Economy",
    author: "Priya Sharma",
    readTime: "4 min read",
    publishedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
  {
    id: "4",
    title: "Bitcoin crosses $80k amid ETF inflows",
    summary:
      "Bitcoin surged past the $80,000 mark as institutional ETF inflows accelerated following renewed regulatory clarity from the SEC.",
    category: "Crypto",
    author: "Marcus Lee",
    readTime: "3 min read",
    publishedAt: new Date(Date.now() - 1000 * 60 * 130).toISOString(),
  },
  {
    id: "5",
    title: "Oil prices slide on OPEC output surprise",
    summary:
      "Crude prices fell sharply after OPEC+ members unexpectedly agreed to raise production quotas, citing concerns about demand slowdown in Asia.",
    category: "Energy",
    author: "James Okafor",
    readTime: "4 min read",
    publishedAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
  },
  {
    id: "6",
    title: "Apple beats Q2 earnings estimates",
    summary:
      "Apple reported quarterly earnings well above Wall Street expectations, driven by strong iPhone 16 sales and robust services revenue growth.",
    category: "Earnings",
    author: "Linda Tran",
    readTime: "5 min read",
    publishedAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
  },
  {
    id: "7",
    title: "Ethereum upgrade boosts DeFi activity",
    summary:
      "Following the latest Ethereum network upgrade, decentralized finance protocols reported a 35% increase in total value locked within 48 hours.",
    category: "Crypto",
    author: "Marcus Lee",
    readTime: "4 min read",
    publishedAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
  },
  {
    id: "8",
    title: "NVIDIA revenue surges on AI chip demand",
    summary:
      "NVIDIA reported record quarterly revenue fueled by insatiable demand for H100 and Blackwell GPUs from hyperscalers and enterprise AI labs.",
    category: "Tech Sector",
    author: "David Kovacs",
    readTime: "6 min read",
    publishedAt: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
  },
];

export async function getNews(): Promise<NewsArticle[]> {
  return newsData;
}

export function getCategories(articles: NewsArticle[]): string[] {
  const unique = Array.from(new Set(articles.map((a) => a.category)));
  return ["All", ...unique.sort()];
}