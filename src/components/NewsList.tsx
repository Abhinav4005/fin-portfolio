import { NewsArticle } from "@/types/news";

interface NewsListProps {
  news: NewsArticle[];
}

export default function NewsList({ news }: NewsListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {news.map((article) => (
        <div
          key={article.id}
          className="group relative bg-zinc-950/45 border border-zinc-800/80 p-6 rounded-2xl transition-all duration-300 hover:border-zinc-700/80 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-500/[0.02] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-teal-500/10 border border-teal-500/25 text-teal-400">
                {article.category}
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">
                {article.readTime}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-teal-400 transition duration-200">
              {article.title}
            </h3>

            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              {article.summary}
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-zinc-900 text-xs text-zinc-500">
            <span className="font-medium">By {article.author}</span>
            <span className="font-mono">
              {new Date(article.publishedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}