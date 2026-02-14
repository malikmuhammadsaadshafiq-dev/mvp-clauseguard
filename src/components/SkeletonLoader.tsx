'use client'

export function SkeletonLoader() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div 
          key={i} 
          className="bg-gray-900/80 border border-cyan-500/30 rounded-lg p-6 space-y-4"
        >
          <div className="flex justify-between items-start">
            <div className="space-y-2 flex-1">
              <div className="h-6 w-2/3 skeleton rounded" />
              <div className="h-4 w-1/3 skeleton rounded" />
            </div>
            <div className="h-8 w-24 skeleton rounded-full" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-full skeleton rounded" />
            <div className="h-4 w-5/6 skeleton rounded" />
          </div>
          <div className="flex gap-2 pt-2">
            <div className="h-8 w-20 skeleton rounded" />
            <div className="h-8 w-20 skeleton rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}