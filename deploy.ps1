# ValtRealtor Deployment Script (PowerShell)
# Deploy to: 188.245.43.73 (realtor.valtara.ai)

$ErrorActionPreference = "Stop"

$SERVER_IP = "188.245.43.73"
$SERVER_USER = "ubuntu"
$SSH_KEY = "ubuntu-ky.pem"
$APP_NAME = "valtrealtor"
$APP_DIR = "/home/ubuntu/valtrealtor"
$DOMAIN = "realtor.valtara.ai"

Write-Host "🚀 Starting deployment to $DOMAIN ($SERVER_IP)..." -ForegroundColor Green

# Build the application locally
Write-Host "📦 Building production bundle..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

# Create deployment package
Write-Host "📂 Creating deployment package..." -ForegroundColor Yellow
tar -czf deploy.tar.gz .next public package.json package-lock.json next.config.mjs

# Set correct permissions for SSH key
Write-Host "🔑 Setting SSH key permissions..." -ForegroundColor Yellow
icacls $SSH_KEY /inheritance:r
icacls $SSH_KEY /grant:r "$($env:USERNAME):(R)"

# Upload to server
Write-Host "⬆️  Uploading to server..." -ForegroundColor Yellow
scp -i $SSH_KEY deploy.tar.gz "${SERVER_USER}@${SERVER_IP}:/tmp/"

# Deploy on server
Write-Host "🔧 Deploying on server..." -ForegroundColor Yellow
$deployScript = @'
set -e

APP_DIR="/home/ubuntu/valtrealtor"
APP_NAME="valtrealtor"

# Create app directory
mkdir -p "$APP_DIR"
cd "$APP_DIR"

# Extract files
echo "Extracting files..."
tar -xzf /tmp/deploy.tar.gz
rm /tmp/deploy.tar.gz

# Install dependencies
echo "Installing dependencies..."
npm ci --production

# Setup or restart PM2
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
'@

ssh -i $SSH_KEY "${SERVER_USER}@${SERVER_IP}" $deployScript

# Cleanup
Remove-Item deploy.tar.gz -Force

Write-Host ""
Write-Host "✅ Deployment successful!" -ForegroundColor Green
Write-Host "🌐 Your application should be available at: https://$DOMAIN" -ForegroundColor Cyan
Write-Host "📊 Check logs with: ssh -i $SSH_KEY ${SERVER_USER}@${SERVER_IP} 'pm2 logs $APP_NAME'" -ForegroundColor Yellow
