# R2 Image Gallery - Technical Research

## Cloudflare R2 Integration

### Decision
Use the official Cloudflare S3 Client SDK (@aws-sdk/client-s3) with custom endpoint configuration for R2.

### Rationale
- R2 is S3-compatible and provides a standard S3 API interface
- Official SDK ensures compatibility and security
- Well-documented with strong TypeScript support
- Can be used with R2's custom endpoint URL

### Alternatives Considered
1. Direct REST API calls
   - Rejected due to complexity of signature calculation
2. Custom R2 clients
   - Rejected due to limited maintenance and support

## Masonry Layout Implementation

### Decision
Use `react-masonry-css` for the masonry layout.

### Rationale
- Lightweight and performant
- Pure CSS-based solution with no runtime calculations
- Native support for responsive breakpoints
- Easy integration with Next.js

### Alternatives Considered
1. CSS Grid with `grid-auto-flow: dense`
   - Rejected due to inconsistent image sizing
2. `react-photo-gallery`
   - Rejected due to extra dependencies and complexity

## Image Loading Strategy

### Decision
Implement infinite scroll using Intersection Observer API with the following parameters:
- Initial load: 20 images
- Load threshold: 400px from bottom
- Batch size: 20 images per load
- Loading debounce: 200ms

### Rationale
- Smooth user experience
- Efficient resource usage
- Native browser API support
- Prevents unnecessary downloads

### Alternatives Considered
1. Traditional pagination
   - Rejected due to poorer UX
2. "Load More" button
   - Rejected due to extra user interaction required

## Image Optimization

### Decision
Use Next.js Image component with Cloudflare R2 public URL as loader

### Rationale
- Automatic image optimization
- Responsive sizes
- WebP format support
- CDN caching benefits
- Lazy loading built-in

### Alternatives Considered
1. Manual `<img>` tags
   - Rejected due to lack of optimization
2. Custom image optimization
   - Rejected due to complexity and maintenance overhead