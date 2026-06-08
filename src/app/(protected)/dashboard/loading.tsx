export default function DashboardLoading() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-950/60 border border-zinc-800/80 p-6 rounded-2xl">
        <div className="space-y-2">
          <div className="skeleton h-8 w-56 rounded-lg" />
          <div className="skeleton h-4 w-40 rounded" />
        </div>
        <div className="flex items-center gap-3">
          <div className="skeleton h-7 w-32 rounded-lg" />
          <div className="skeleton h-7 w-28 rounded-lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="bg-zinc-950/60 border border-zinc-800/80 p-6 rounded-xl space-y-3"
          >
            <div className="skeleton h-3 w-28 rounded" />
            <div className="skeleton h-8 w-36 rounded-lg" />
            <div className="skeleton h-3 w-20 rounded" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-zinc-950/45 border border-zinc-800/80 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-zinc-800/80 space-y-1">
            <div className="skeleton h-5 w-32 rounded" />
            <div className="skeleton h-3 w-44 rounded" />
          </div>

          <div className="grid grid-cols-6 px-5 py-3 border-b border-zinc-900">
            {["w-16", "w-10", "w-18", "w-20", "w-18", "w-14"].map((w, i) => (
              <div key={i} className={`skeleton h-3 ${w} rounded justify-self-end first:justify-self-start`} />
            ))}
          </div>

          {[0, 1].map((row) => (
            <div key={row} className="grid grid-cols-6 px-5 py-5 border-b border-zinc-900/60 items-center">
              <div className="space-y-1.5">
                <div className="skeleton h-4 w-12 rounded" />
                <div className="skeleton h-3 w-20 rounded" />
              </div>
              {["w-8", "w-14", "w-16", "w-16", "w-16"].map((w, i) => (
                <div key={i} className={`skeleton h-4 ${w} rounded justify-self-end`} />
              ))}
            </div>
          ))}
        </div>

        <div className="bg-zinc-950/45 border border-zinc-800/80 rounded-2xl p-5">
          <div className="pb-4 border-b border-zinc-800/80 mb-4 space-y-1">
            <div className="skeleton h-5 w-28 rounded" />
            <div className="skeleton h-3 w-40 rounded" />
          </div>

          <div className="space-y-2.5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between border-l-2 border-zinc-800 pl-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <div className="skeleton h-3 w-10 rounded" />
                  <div className="skeleton h-3 w-8 rounded" />
                  <div className="skeleton h-3 w-16 rounded" />
                </div>
                <div className="skeleton h-4 w-12 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
