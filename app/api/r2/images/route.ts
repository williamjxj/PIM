import { NextRequest, NextResponse } from 'next/server';
import { r2Utils } from '@/lib/r2-client';

/**
 * API route to fetch images from R2
 * GET /api/r2/images?cursor=...&limit=50
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const cursor = searchParams.get('cursor') || undefined;
    const limit = parseInt(searchParams.get('limit') || '50');

    const response = await r2Utils.listImages(cursor, limit);
    
    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching R2 images:', error);
    return NextResponse.json(
      { error: 'Failed to fetch images' },
      { status: 500 }
    );
  }
}

