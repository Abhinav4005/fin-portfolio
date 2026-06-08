import NewsFilter from "@/components/NewsFilter";
import IsrTimestamp from "@/components/IsrTimestamp";
import { getNews, getCategories } from "@/services/news.service";

export const revalidate = 30;

export const metadata = {
  title: "Market News | FinApp Portfolio Dashboard",
  description:
    "Stay updated with financial market insights, tech stock rallies, and global economic changes.",
};

export default async function NewsPage() {
  const news = await getNews();
  const categories = getCategories(news);
  const regeneratedAt = new Date().toISOString();

  return (
    <main className="space-y-8 animate-fadeIn">
      <div className="bg-gradient-to-r from-zinc-950 to-zinc-900 border border-zinc-800/80 p-6 rounded-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Market News
            </h1>
            <p className="text-zinc-400 text-sm mt-1">
              Statically compiled financial briefs and analytical reporting
            </p>
          </div>

          <div className="flex flex-col items-end gap-1.5 text-right">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/25 text-teal-400 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              ISR: Revalidate 30s
            </span>
            <IsrTimestamp regeneratedAt={regeneratedAt} />
          </div>
        </div>

        <div className="mt-4 p-3 bg-teal-950/10 border border-teal-900/30 rounded-lg text-xs text-teal-300/80 leading-relaxed">
          <strong>ISR demo:</strong> This page is statically compiled at build time and regenerated in the background at most once every 30 seconds upon a new request.
        </div>
      </div>

      <NewsFilter articles={news} categories={categories} />
    </main>
  );
}