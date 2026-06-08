import { headers, cookies } from "next/headers";
import DashboardContainer from "@/components/DashboardContainer";
import { logger } from "@/lib/logger";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard | FinApp Portfolio Management",
  description: "View real-time performance, value trends, and profit calculations.",
};

async function getPortfolioData() {
  let hostUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  try {
    const headersList = await headers();
    const host = headersList.get("host");
    if (host) {
      const protocol = host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https";
      hostUrl = `${protocol}://${host}`;
    }
  } catch (error) {
    logger.error("Failed to read headers during portfolio data fetch:", error);
  }

  const cookieStore = await cookies();
  const authToken = cookieStore.get("auth-token")?.value;

  try {
    const res = await fetch(`${hostUrl}/api/portfolio`, {
      cache: "no-store",
      headers: authToken ? { Cookie: `auth-token=${authToken}` } : {},
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    logger.error("Portfolio API Fetch Error:", error);
    throw error;
  }
}

export default async function DashboardPage() {
  try {
    const portfolio = await getPortfolioData();

    return <DashboardContainer initialPortfolio={portfolio} />;
  } catch (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fadeIn">
        <div className="w-12 h-12 bg-red-950/30 border border-red-800/60 rounded-full flex items-center justify-center text-red-500 mb-4">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-white">Could not load portfolio data</h2>
        <p className="text-zinc-400 text-sm mt-2 max-w-md">
          There was an issue communicating with the local API service. Please verify the application server status.
        </p>
      </div>
    );
  }
}