#!/bin/bash

# Server Setup Script for ValtRealtor
# Run this on the Ubuntu server: 188.245.43.73

set -e

echo "🔧 Setting up ValtRealtor server environment..."

# Update system
echo "📦 Updating system packages..."
sudo apt-get update
sudo apt-get upgrade -y

# Install Node.js 20.x
echo "📦 Installing Node.js 20.x..."
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 globally
echo "📦 Installing PM2..."
sudo npm install -g pm2

# Install and configure nginx
echo "📦 Installing nginx..."
sudo apt-get install -y nginx

# Configure nginx for Next.js
echo "🔧 Configuring nginx..."
sudo tee /etc/nginx/sites-available/valtrealtor > /dev/null << 'EOF'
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
EOF

# Enable site
sudo ln -sf /etc/nginx/sites-available/valtrealtor /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx

# Install certbot for SSL (optional)
echo "📦 Installing certbot for SSL..."
sudo apt-get install -y certbot python3-certbot-nginx

echo ""
echo "✅ Server setup complete!"
echo ""
echo "Next steps:"
echo "1. Run the deployment script from your local machine"
echo "2. (Optional) Setup SSL: sudo certbot --nginx -d realtor.valtara.ai"
echo ""
echo "To check status:"
echo "  - PM2 status: pm2 status"
echo "  - Nginx status: sudo systemctl status nginx"
echo "  - App logs: pm2 logs valtrealtor"
