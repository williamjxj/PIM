import { r2Utils } from '@/lib/r2-client';

export default async function R2GalleryPage() {
  let images: any[] = [];
  let error: string | null = null;

  try {
    const response = await r2Utils.listImages(undefined, 50);
    images = response.assets || [];
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load images';
  }

  if (error) {
    return (
      <div className="p-4">
        <div className="mb-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Image Gallery</h1>
        </div>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-red-500 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">Image Gallery</h1>
        <p className="text-gray-600 mt-2">Found {images.length} images</p>
      </div>
      
      {images.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No images found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image) => (
            <div
              key={image.key}
              className="relative group cursor-pointer overflow-hidden rounded-lg"
            >
              <img
                src={image.url}
                alt={image.filename || image.key}
                className="w-full h-auto object-cover transition-transform duration-200 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}