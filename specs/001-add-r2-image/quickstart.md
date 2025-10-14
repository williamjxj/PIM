# R2 Image Gallery - Quickstart Guide

## Overview

The R2 Image Gallery is a new tab in the PIM Suite that displays images stored in your Cloudflare R2 bucket using a responsive masonry layout with infinite scroll.

## Prerequisites

1. Cloudflare R2 configuration in `.env.local`:
   ```
   R2_ACCESS_KEY_ID=your_access_key
   R2_SECRET_ACCESS_KEY=your_secret_key
   R2_ACCOUNT_ID=your_account_id
   R2_BUCKET_NAME=static-assets
   R2_PUBLIC_URL=your_public_url
   R2_ENABLED=true
   R2_ENDPOINT_URL=your_endpoint_url
   ```

2. Images uploaded to your R2 bucket

## Development

1. Navigate to the R2 Gallery implementation:
   ```bash
   cd app/r2-gallery
   ```

2. Key files:
   - `page.tsx`: Main gallery page component
   - `components/ImageGrid.tsx`: Masonry layout implementation
   - `components/ImagePreview.tsx`: Image preview modal
   - `actions.ts`: Server actions for R2 integration

3. Test your changes:
   ```bash
   npm run dev
   ```

4. Visit http://localhost:3000 and click the "R2" tab

## Testing

1. Unit tests:
   ```bash
   npm test app/r2-gallery
   ```

2. Manual testing checklist:
   - [ ] Images load in masonry layout
   - [ ] Infinite scroll loads more images
   - [ ] Image preview modal works
   - [ ] Hover shows image details
   - [ ] Responsive layout works on different screen sizes

## Troubleshooting

1. If images don't load:
   - Check R2 credentials in `.env.local`
   - Verify bucket permissions
   - Check browser console for errors

2. If layout issues occur:
   - Clear browser cache
   - Check for CSS conflicts
   - Verify image dimensions

## Additional Resources

- [Cloudflare R2 Documentation](https://developers.cloudflare.com/r2/)
- [react-masonry-css Documentation](https://www.npmjs.com/package/react-masonry-css)
- [Next.js Image Component](https://nextjs.org/docs/basic-features/image-optimization)