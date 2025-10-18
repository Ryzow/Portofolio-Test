export default function BlogLoading() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container-custom">
        {/* Skeleton Header */}
        <div className="text-center mb-16">
          <div className="h-12 bg-slate-700 rounded-lg w-64 mx-auto mb-4 animate-pulse"></div>
          <div className="h-6 bg-slate-700 rounded w-96 mx-auto animate-pulse"></div>
        </div>

        {/* Skeleton Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 animate-pulse">
              <div className="h-6 bg-slate-700 rounded w-24 mb-4"></div>
              <div className="h-8 bg-slate-700 rounded w-full mb-3"></div>
              <div className="h-4 bg-slate-700 rounded w-full mb-2"></div>
              <div className="h-4 bg-slate-700 rounded w-3/4 mb-4"></div>
              <div className="flex justify-between">
                <div className="h-4 bg-slate-700 rounded w-20"></div>
                <div className="h-4 bg-slate-700 rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}