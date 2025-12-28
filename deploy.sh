#!/bin/bash

# ValtRealtor Deployment Script
# Deploy to: 188.245.43.73 (realtor.valtara.ai)

set -e

SERVER_IP="188.245.43.73"
SERVER_USER="ubuntu"
SSH_KEY="ubuntu-ky.pem"
APP_NAME="valtrealtor"
APP_DIR="/home/ubuntu/valtrealtor"
DOMAIN="realtor.valtara.ai"

echo "🚀 Starting deployment to $DOMAIN ($SERVER_IP)..."

# Build the application locally
echo "📦 Building production bundle..."
npm run build

# Create deployment package
echo "📂 Creating deployment package..."
tar -czf deploy.tar.gz \
  .next \
  public \
  package.json \
  package-lock.json \
  next.config.mjs \
  --exclude=node_modules \
  --exclude=.git

# Upload to server
echo "⬆️  Uploading to server..."
scp -i "$SSH_KEY" deploy.tar.gz "$SERVER_USER@$SERVER_IP:/tmp/"

# Deploy on server
echo "🔧 Deploying on server..."
ssh -i "$SSH_KEY" "$SERVER_USER@$SERVER_IP" << 'ENDSSH'
set -e

APP_DIR="/home/ubuntu/valtrealtor"
APP_NAME="valtrealtor"

# Create app directory if it doesn't exist
mkdir -p "$APP_DIR"
cd "$APP_DIR"

# Extract the deployment package
echo "Extracting files..."
tar -xzf /tmp/deploy.tar.gz
rm /tmp/deploy.tar.gz

# Install dependencies
echo "Installing dependencies..."
npm ci --production

# Configure PM2 if not already configured
if ! pm2 list | grep -q "$APP_NAME"; then
  echo "Setting up PM2..."
  pm2 start npm --name "$APP_NAME" -- start
  pm2 save
  pm2 startup systemd -u ubuntu --hp /home/ubuntu
else
  echo "Restarting application..."
  pm2 restart "$APP_NAME"
fi

echo "✅ Deployment complete!"
pm2 status
ENDSSH

# Cleanup
rm deploy.tar.gz

echo ""
echo "✅ Deployment successful!"
echo "🌐 Your application should be available at: https://$DOMAIN"
echo "📊 Check logs with: ssh -i $SSH_KEY $SERVER_USER@$SERVER_IP 'pm2 logs $APP_NAME'"
