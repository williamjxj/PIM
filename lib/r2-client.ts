import { S3Client, ListObjectsV2Command, GetObjectCommand } from '@aws-sdk/client-s3';
import { R2ImageAsset, R2ListResponse } from '@/types/r2';

// Check if R2 environment variables are configured
const isR2Configured = () => {
  return !!(
    process.env.R2_ENDPOINT_URL &&
    process.env.R2_ACCESS_KEY_ID &&
    process.env.R2_SECRET_ACCESS_KEY &&
    process.env.R2_BUCKET_NAME &&
    process.env.R2_PUBLIC_URL
  );
};

const r2Client = new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT_URL,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

const BUCKET_NAME = process.env.R2_BUCKET_NAME!;
const PUBLIC_URL_PREFIX = process.env.R2_PUBLIC_URL!;

export async function listImages(cursor?: string, limit: number = 50): Promise<R2ListResponse> {
  if (!isR2Configured()) {
    throw new Error('R2 configuration is missing. Please check your environment variables.');
  }

  try {
    const command = new ListObjectsV2Command({
      Bucket: BUCKET_NAME,
      MaxKeys: limit,
      ContinuationToken: cursor,
    });

    const response = await r2Client.send(command);
    
    const assets: R2ImageAsset[] = (response.Contents || [])
      .filter(obj => {
        const contentType = obj.Key?.split('.').pop()?.toLowerCase();
        return contentType && ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(contentType);
      })
      .map(obj => ({
        key: obj.Key!,
        size: obj.Size!,
        lastModified: obj.LastModified!,
        etag: obj.ETag!,
        url: `${PUBLIC_URL_PREFIX}/${obj.Key}`,
        type: obj.Key!.split('.').pop()?.toLowerCase() || '',
      }));

    return {
      assets,
      nextCursor: response.NextContinuationToken,
      hasMore: !!response.NextContinuationToken,
    };
  } catch (error) {
    console.error('Error listing R2 images:', error);
    throw error;
  }
}

export async function getImageMetadata(key: string): Promise<Partial<R2ImageAsset>> {
  if (!isR2Configured()) {
    throw new Error('R2 configuration is missing. Please check your environment variables.');
  }

  try {
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    });

    const response = await r2Client.send(command);
    const metadata = response.Metadata || {};

    return {
      width: metadata.width ? parseInt(metadata.width) : undefined,
      height: metadata.height ? parseInt(metadata.height) : undefined,
    };
  } catch (error) {
    console.error('Error getting image metadata:', error);
    return {};
  }
}

export const r2Utils = {
  listImages,
  getImageMetadata,
};
