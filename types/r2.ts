export interface R2ImageAsset {
  key: string;
  size: number;
  lastModified: Date;
  etag: string;
  url: string;
  type: string;
  contentType?: string;
  filename?: string;
  width?: number;
  height?: number;
}

export interface R2ListResponse {
  assets: R2ImageAsset[];
  nextCursor?: string;
  hasMore: boolean;
}

export interface ImageGalleryState {
  images: R2ImageAsset[];
  loading: boolean;
  error?: string;
  hasMore: boolean;
  cursor?: string;
}

export type ImageSortOption = 'date' | 'name' | 'size';
export type ImageViewMode = 'grid' | 'list';

export interface ImageGalleryFilter {
  sortBy: ImageSortOption;
  viewMode: ImageViewMode;
  search?: string;
  fileTypes?: string[];
}
