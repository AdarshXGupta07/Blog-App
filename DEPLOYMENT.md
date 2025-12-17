# MegaBlog Deployment Guide

## Overview
This guide will help you deploy your MegaBlog website with Appwrite database backend.

## Prerequisites
- Node.js 18+ installed
- Netlify account (for hosting)
- Appwrite account (for database)

## Step 1: Set Up Appwrite Database

1. **Create Appwrite Project**
   - Go to [https://cloud.appwrite.io](https://cloud.appwrite.io)
   - Sign up/sign in
   - Create a new project

2. **Create Database**
   - In your project, go to Databases
   - Click "Create Database"
   - Name: `megablog_database`
   - Note the Database ID

3. **Create Collection**
   - Click "Create Collection"
   - Name: `posts`
   - Add these attributes:

| Attribute | Type | Size | Required | Default |
|-----------|------|------|----------|---------|
| title | String | 255 | Yes | - |
| slug | String | 255 | Yes | - |
| content | String | 1000000 | Yes | - |
| excerpt | String | 500 | No | - |
| featured_image | String | 1000 | No | - |
| status | String | 20 | Yes | draft |
| published_at | DateTime | - | No | - |
| author_id | String | 255 | Yes | - |
| author_name | String | 255 | Yes | - |
| categories | String | 1000 | No | - |
| tags | String | 1000 | No | - |
| view_count | Integer | - | No | 0 |
| likes_count | Integer | - | No | 0 |
| comments_count | Integer | - | No | 0 |

4. **Create Indexes**
   - Create index on `slug` (ASC)
   - Create index on `status` + `published_at` (ASC + DESC)
   - Create index on `author_id` (ASC)

5. **Set Permissions**
   - Read: `role:all`
   - Create: `role:member`
   - Update: `role:member`
   - Delete: `role:member`

6. **Create Storage Bucket**
   - Go to Storage
   - Click "Create Bucket"
   - Name: `blog_images`
   - File Security: Disabled
   - Allowed File Types: jpeg, png, gif, webp
   - Max File Size: 10MB
   - Set Read permissions: `role:all`
   - Set Write permissions: `role:member`

## Step 2: Configure Environment Variables

1. **Update .env file**
   ```env
   VITE_APPWRITE_URL=https://cloud.appwrite.io/v1
   VITE_APPWRITE_PROJECT_ID=your_actual_project_id
   VITE_APPWRITE_DATABASE_ID=your_actual_database_id
   VITE_APPWRITE_COLLECTION_ID=your_actual_collection_id
   VITE_APPWRITE_BUCKET_ID=your_actual_bucket_id
   ```

2. **Replace placeholder values** with your actual Appwrite credentials

## Step 3: Deploy to Netlify

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect Netlify**
   - Go to [https://netlify.com](https://netlify.com)
   - Sign up/sign in
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - Select your blog repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `18`

4. **Set Environment Variables in Netlify**
   - Go to Site settings → Environment variables
   - Add all your VITE_ variables from your .env file

5. **Deploy**
   - Click "Deploy site"
   - Netlify will automatically build and deploy your site

## Step 4: Test Your Deployment

1. **Visit your site** at the provided Netlify URL
2. **Test blog functionality**:
   - Creating posts
   - Viewing posts
   - Image uploads
   - User authentication

## Troubleshooting

### Common Issues

1. **Build fails with Terser error**
   ```bash
   npm install terser --save-dev
   ```

2. **Environment variables not working**
   - Ensure all variables start with `VITE_`
   - Check Netlify environment variables match your .env

3. **Appwrite connection issues**
   - Verify your Appwrite URL and Project ID
   - Check if your database/collection IDs are correct
   - Ensure permissions are set correctly

4. **Images not uploading**
   - Check bucket permissions
   - Verify bucket ID in environment variables
   - Ensure file types are allowed

### Debug Mode

To enable debug mode, temporarily remove these lines from `vite.config.js`:
```javascript
terserOptions: {
  compress: {
    drop_console: true,
    drop_debugger: true,
  },
},
```

## Performance Optimization

Your site is already optimized with:
- Code splitting for better loading
- Image optimization
- CSS and JS minification
- Browser caching headers
- Security headers

## Maintenance

- Regularly update dependencies: `npm update`
- Monitor Appwrite usage and limits
- Backup your database regularly
- Update Netlify environment variables when needed

## Support

If you encounter issues:
1. Check browser console for errors
2. Verify all environment variables
3. Check Appwrite project settings
4. Review Netlify build logs

Your MegaBlog is now ready for production!
