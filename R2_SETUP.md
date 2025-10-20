# Cloudflare R2 Setup Guide

This guide will help you set up Cloudflare R2 for the image gallery feature.

## Prerequisites

1. A Cloudflare account
2. R2 bucket created in Cloudflare dashboard

## Step 1: Create R2 Bucket

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **R2 Object Storage**
3. Click **Create bucket**
4. Choose a unique bucket name (e.g., `my-app-static-assets`)
5. Select a location close to your users
6. Click **Create bucket**

## Step 2: Generate API Token

1. In the R2 dashboard, go to **Manage R2 API tokens**
2. Click **Create API token**
3. Choose **Custom token**
4. Set permissions:
   - **Account**: `Cloudflare R2:Edit`
   - **Zone Resources**: Include your bucket
5. Click **Continue to summary**
6. Copy the **Access Key ID** and **Secret Access Key**

## Step 3: Configure Public Access (Optional)

If you want public access to your images:

1. Go to your bucket settings
2. Navigate to **Settings** tab
3. Under **Public access**, click **Allow Access**
4. Copy the **R2.dev subdomain** URL (e.g., `https://pub-xxxxx.r2.dev`)

## Step 4: Environment Variables

Create a `.env.local` file in your project root with the following variables:

```bash
# R2 Credentials
R2_ACCESS_KEY_ID=your_access_key_here
R2_SECRET_ACCESS_KEY=your_secret_key_here
R2_BUCKET_NAME=your_bucket_name_here

# R2 Public URL (if you enabled public access)
NEXT_PUBLIC_R2_PUBLIC_URL=https://pub-xxxxx.r2.dev

# Supabase Configuration (required for authentication and storage features)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET=your-bucket-name

# Optional: Server-side operations only
# SECURITY WARNING: Never expose this key in client-side code
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here

# R2 Endpoint (your account endpoint)
NEXT_PUBLIC_R2_ENDPOINT=https://your-account-id.r2.cloudflarestorage.com
```

## Step 5: Upload Test Images

1. Go to your R2 bucket in the Cloudflare dashboard
2. Click **Upload** and add some test images (JPG, PNG, GIF, WebP)
3. Make sure the images are in the root of the bucket or note their path

## Step 6: Test the Gallery

1. Start your development server: `npm run dev`
2. Navigate to `/r2-gallery`
3. You should see your uploaded images

## Troubleshooting

### "R2 configuration is missing" Error

This means your environment variables are not set correctly. Check:

1. `.env.local` file exists in project root
2. All required variables are present
3. No typos in variable names
4. Restart your development server after adding variables

### "Access Denied" Error

This usually means:

1. Your API token doesn't have the right permissions
2. Your bucket name is incorrect
3. Your endpoint URL is wrong

### No Images Showing

1. Check if images are actually in your R2 bucket
2. Verify the `NEXT_PUBLIC_R2_PUBLIC_URL` is correct
3. Check browser console for CORS errors
4. Ensure images are in supported formats (JPG, PNG, GIF, WebP)

## Security Notes

- Never commit `.env.local` to version control
- Use environment-specific API tokens
- Consider using R2's public access settings for public images
- For production, use proper CORS configuration

## Cost Considerations

- R2 charges for storage and requests
- Public access may incur additional costs
- Monitor your usage in the Cloudflare dashboard
