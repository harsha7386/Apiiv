#!/bin/bash
# AWS Frontend Deployment Script

echo "🚀 Deploying APIIV Frontend to AWS S3..."

# Build main website
echo "Building main website..."
npm run build

# Upload to S3
echo "Uploading to S3..."
aws s3 sync build/ s3://apiiv-website --delete

# Invalidate CloudFront cache
echo "Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"

echo "✅ Frontend deployment completed!"