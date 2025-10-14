import { useState, useEffect, useCallback } from 'react';
import { ImageGalleryState, R2ImageAsset, ImageGalleryFilter, R2ListResponse } from '@/types/r2';

const ITEMS_PER_PAGE = 50;

export function useImageGallery(initialFilter?: Partial<ImageGalleryFilter>) {
  const [state, setState] = useState<ImageGalleryState>({
    images: [],
    loading: false,
    error: undefined,
    hasMore: true,
    cursor: undefined,
  });

  const [filter, setFilter] = useState<ImageGalleryFilter>({
    sortBy: 'date',
    viewMode: 'grid',
    ...initialFilter,
  });

  const loadMore = useCallback(async () => {
    if (state.loading || !state.hasMore) return;

    setState(prev => ({ ...prev, loading: true }));

    try {
      const params = new URLSearchParams();
      if (state.cursor) params.set('cursor', state.cursor);
      params.set('limit', ITEMS_PER_PAGE.toString());

      const response = await fetch(`/api/r2/images?${params}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: R2ListResponse = await response.json();
      
      setState(prev => ({
        ...prev,
        images: [...prev.images, ...data.assets],
        loading: false,
        hasMore: data.hasMore,
        cursor: data.nextCursor,
        error: undefined,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to load images',
      }));
    }
  }, [state.cursor, state.hasMore, state.loading]);

  const refreshGallery = useCallback(async () => {
    console.log('refreshGallery: Starting to fetch images');
    setState({
      images: [],
      loading: true,
      error: undefined,
      hasMore: true,
      cursor: undefined,
    });

    try {
      const params = new URLSearchParams();
      params.set('limit', ITEMS_PER_PAGE.toString());

      console.log('refreshGallery: Fetching from /api/r2/images');
      const response = await fetch(`/api/r2/images?${params}`);
      console.log('refreshGallery: Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: R2ListResponse = await response.json();
      console.log('refreshGallery: Received', data.assets.length, 'images');
      
      setState({
        images: data.assets,
        loading: false,
        error: undefined,
        hasMore: data.hasMore,
        cursor: data.nextCursor,
      });
    } catch (error) {
      console.error('refreshGallery: Error occurred:', error);
      setState({
        images: [],
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to load images',
        hasMore: false,
        cursor: undefined,
      });
    }
  }, []);

  const updateFilter = useCallback((newFilter: Partial<ImageGalleryFilter>) => {
    setFilter(prev => ({ ...prev, ...newFilter }));
  }, []);

  useEffect(() => {
    console.log('useImageGallery: useEffect called, calling refreshGallery');
    refreshGallery();
  }, [refreshGallery]);

  return {
    ...state,
    filter,
    updateFilter,
    loadMore,
    refreshGallery,
  };
}