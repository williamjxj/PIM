'use client';

export default function R2GalleryLoading() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-4">
          <div className="h-9 w-24 bg-gray-200 dark:bg-gray-800 animate-pulse rounded-lg" />
          <div className="h-9 w-24 bg-gray-200 dark:bg-gray-800 animate-pulse rounded-lg" />
        </div>
        <div className="h-9 w-20 bg-gray-200 dark:bg-gray-800 animate-pulse rounded-lg" />
      </div>

      <div className="flex-1 p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square bg-gray-200 dark:bg-gray-800 animate-pulse rounded-lg"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
