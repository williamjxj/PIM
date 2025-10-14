# R2 Image Gallery - Data Model

## Entities

### R2Image

Represents an image asset stored in Cloudflare R2.

#### Properties

| Property | Type | Description | Validation Rules |
|----------|------|-------------|------------------|
| key | string | Unique identifier/path in R2 bucket | Required, must be valid path |
| url | string | Public URL for the image | Required, must be valid URL |
| size | number | File size in bytes | Required, > 0 |
| lastModified | Date | Last modification timestamp | Required |
| contentType | string | MIME type of the image | Required, must be valid image type |
| width | number? | Image width in pixels | Optional |
| height | number? | Image height in pixels | Optional |
| filename | string | Original filename | Required |

#### State

This is a read-only entity. All modifications are handled through the R2 bucket directly.

#### Validation Rules

- `contentType` must be one of:
  - image/jpeg
  - image/png
  - image/gif
  - image/webp
  - image/svg+xml

### ImageGalleryState

Manages the state of the image gallery view.

#### Properties

| Property | Type | Description |
|----------|------|-------------|
| images | R2Image[] | Currently loaded images |
| loading | boolean | Loading state for infinite scroll |
| error | string? | Error message if loading fails |
| lastLoadedKey | string? | Key of last loaded image for pagination |

## Relationships

- R2Image entities are independent and have no relationships to other entities
- ImageGalleryState maintains an ordered list of R2Image entities

## API Contracts

### List Images

```typescript
interface ListImagesRequest {
  limit: number;         // Number of images to load (default: 20)
  startAfter?: string;  // Key to start loading from
}

interface ListImagesResponse {
  images: R2Image[];
  hasMore: boolean;     // Whether more images are available
}
```

### Get Image Details

```typescript
interface GetImageDetailsRequest {
  key: string;  // Image key in R2
}

interface GetImageDetailsResponse {
  image: R2Image;
}
```