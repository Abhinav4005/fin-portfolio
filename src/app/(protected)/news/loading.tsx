export default function NewsLoading() {
  return (
    <div className="space-y-8">
      <div className="bg-zinc-950/60 border border-zinc-800/80 p-6 rounded-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="skeleton h-8 w-40 rounded-lg" />
            <div className="skeleton h-4 w-64 rounded" />
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="skeleton h-6 w-36 rounded-full" />
            <div className="skeleton h-3 w-44 rounded" />
          </div>
        </div>
        <div className="mt-4 skeleton h-12 w-full rounded-lg" />
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="skeleton h-9 w-full md:w-72 rounded-lg" />
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton h-6 w-20 rounded-full" />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-zinc-950/45 border border-zinc-800/80 p-6 rounded-2xl flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <div className="skeleton h-5 w-24 rounded-full" />
              <div className="skeleton h-3 w-16 rounded" />
            </div>
            <div className="space-y-2">
              <div className="skeleton h-6 w-full rounded" />
              <div className="skeleton h-6 w-4/5 rounded" />
            </div>
            <div className="space-y-1.5">
              <div className="skeleton h-3 w-full rounded" />
              <div className="skeleton h-3 w-full rounded" />
              <div className="skeleton h-3 w-3/4 rounded" />
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-zinc-900">
              <div className="skeleton h-3 w-24 rounded" />
              <div className="skeleton h-3 w-20 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
