import Link from 'next/link'

interface PaginationProps {
  currentPage: number
  totalPages: number
  basePath: string
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  const getPagePath = (page: number) => {
    return page === 1 ? basePath : `${basePath}/page/${page}`
  }

  return (
    <div className="flex justify-center items-center space-x-4 mt-12">
      {/* Previous Button */}
      <Link
        href={getPagePath(currentPage - 1)}
        className={`px-4 py-2 rounded-lg border border-slate-700 transition-colors ${
          currentPage === 1
            ? 'text-slate-600 cursor-not-allowed'
            : 'text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50'
        }`}
        aria-disabled={currentPage === 1}
        tabIndex={currentPage === 1 ? -1 : undefined}
      >
        Previous
      </Link>

      {/* Page Numbers */}
      <div className="flex space-x-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Link
            key={page}
            href={getPagePath(page)}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              currentPage === page
                ? 'bg-cyan-500 text-white border-cyan-500'
                : 'text-slate-400 border-slate-700 hover:text-cyan-400 hover:border-cyan-500/50'
            }`}
          >
            {page}
          </Link>
        ))}
      </div>

      {/* Next Button */}
      <Link
        href={getPagePath(currentPage + 1)}
        className={`px-4 py-2 rounded-lg border border-slate-700 transition-colors ${
          currentPage === totalPages
            ? 'text-slate-600 cursor-not-allowed'
            : 'text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50'
        }`}
        aria-disabled={currentPage === totalPages}
        tabIndex={currentPage === totalPages ? -1 : undefined}
      >
        Next
      </Link>
    </div>
  )
}