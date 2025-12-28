# Automated ValtRealtor Deployment Script
# This script deploys the application to 188.245.43.73 (realtor.valtara.ai)

$ErrorActionPreference = "Stop"

$SERVER_IP = "188.245.43.73"
$SERVER_USER = "root"  # Using root access
$SSH_KEY = "ubuntu-ky.pem"
$APP_NAME = "valtrealtor"
$DOMAIN = "realtor.valtara.ai"

Write-Host "`n🚀 ValtRealtor Automated Deployment" -ForegroundColor Cyan
Write-Host "=" * 50 -ForegroundColor Cyan
Write-Host "Server: $SERVER_IP ($DOMAIN)" -ForegroundColor Yellow
Write-Host "=" * 50 -ForegroundColor Cyan

# Step 1: Build production bundle
Write-Host "`n[1/6] 📦 Building production bundle..." -ForegroundColor Green
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

# Step 2: Create deployment package
Write-Host "`n[2/6] 📂 Creating deployment package..." -ForegroundColor Green
$files = @(
    ".next"
    "public"
    "package.json"
    "package-lock.json"
    "next.config.mjs"
    "ecosystem.config.js"
)

# Create tar archive (requires tar.exe on Windows 10+)
tar -czf deploy.tar.gz @files 2>$null

Write-Host "✓ Package created: deploy.tar.gz" -ForegroundColor Green

# Step 3: Upload deployment package
Write-Host "`n[3/6] ⬆️  Uploading to server..." -ForegroundColor Green
& scp -o StrictHostKeyChecking=no -i $SSH_KEY deploy.tar.gz "${SERVER_USER}@${SERVER_IP}:/tmp/"

# Step 4: Upload server setup script
Write-Host "`n[4/6] 📄 Uploading setup scripts..." -ForegroundColor Green
& scp -o StrictHostKeyChecking=no -i $SSH_KEY server-setup.sh "${SERVER_USER}@${SERVER_IP}:/tmp/"

# Step 5: Execute deployment on server
Write-Host "`n[5/6] 🔧 Deploying on server..." -ForegroundColor Green

$remoteScript = @'
#!/bin/bash
set -e

echo "Starting server-side deployment..."

# Install Node.js if not present
if ! command -v node &> /dev/null; then
    echo "Installing Node.js 20.x..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt-get install -y nodejs
fi

# Install PM2 if not present
if ! command -v pm2 &> /dev/null; then
    echo "Installing PM2..."
    npm install -g pm2
fi

# Install nginx if not present
if ! command -v nginx &> /dev/null; then
    echo "Installing nginx..."
    apt-get update
    apt-get install -y nginx
fi

# Create application directory
APP_DIR="/var/www/valtrealtor"
mkdir -p "$APP_DIR"
cd "$APP_DIR"

# Extract deployment package
echo "Extracting application files..."
tar -xzf /tmp/deploy.tar.gz
rm /tmp/deploy.tar.gz

# Install dependencies
echo "Installing production dependencies..."
npm ci --production --legacy-peer-deps

# Configure nginx
echo "Configuring nginx..."
cat > /etc/nginx/sites-available/valtrealtor << 'NGINX_EOF'
server {
    listen 80;
    server_name realtor.valtara.ai 188.245.43.73;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
NGINX_EOF

ln -sf /etc/nginx/sites-available/valtrealtor /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

# Start or restart application with PM2
if pm2 list | grep -q "valtrealtor"; then
    echo "Restarting application..."
    pm2 restart valtrealtor
else
    echo "Starting application..."
    pm2 start ecosystem.config.js
fi

pm2 save
pm2 startup systemd -u root --hp /root

echo ""
echo "✅ Deployment completed successfully!"
echo "🌐 Application is running at: http://realtor.valtara.ai"
echo ""
pm2 status

'@

# Save script to temp file and execute
$remoteScript | Out-File -FilePath "remote-deploy.sh" -Encoding ASCII
& scp -o StrictHostKeyChecking=no -i $SSH_KEY remote-deploy.sh "${SERVER_USER}@${SERVER_IP}:/tmp/"
& ssh -o StrictHostKeyChecking=no -i $SSH_KEY "${SERVER_USER}@${SERVER_IP}" "chmod +x /tmp/remote-deploy.sh && /tmp/remote-deploy.sh"

Remove-Item remote-deploy.sh -Force

# Step 6: Verify deployment
Write-Host "`n[6/6] ✅ Verifying deployment..." -ForegroundColor Green
& ssh -o StrictHostKeyChecking=no -i $SSH_KEY "${SERVER_USER}@${SERVER_IP}" "pm2 status && curl -s -o /dev/null -w 'HTTP Status: %{http_code}\n' http://localhost:3000"

# Cleanup local files
Remove-Item deploy.tar.gz -Force -ErrorAction SilentlyContinue

Write-Host "`n" + "=" * 50 -ForegroundColor Cyan
Write-Host "✅ DEPLOYMENT SUCCESSFUL!" -ForegroundColor Green
Write-Host "=" * 50 -ForegroundColor Cyan
Write-Host "`n📍 Your application is now live at:" -ForegroundColor Yellow
Write-Host "   🌐 http://realtor.valtara.ai" -ForegroundColor Cyan
Write-Host "   🌐 http://$SERVER_IP" -ForegroundColor Cyan
Write-Host "`n📊 Useful commands:" -ForegroundColor Yellow
Write-Host "   View logs:    ssh -i $SSH_KEY ${SERVER_USER}@${SERVER_IP} 'pm2 logs valtrealtor'" -ForegroundColor Gray
Write-Host "   App status:   ssh -i $SSH_KEY ${SERVER_USER}@${SERVER_IP} 'pm2 status'" -ForegroundColor Gray
Write-Host "   Restart app:  ssh -i $SSH_KEY ${SERVER_USER}@${SERVER_IP} 'pm2 restart valtrealtor'" -ForegroundColor Gray
Write-Host "`n"
