# ValtRealtor Manual Deployment Guide

## Prerequisites Check

The SSH key `ubuntu-ky.pem` is not currently authorized on the server.

## Option 1: Add SSH Key to Server (Recommended)

1. Log into your server at 188.245.43.73 using your current access method
2. Run these commands:

```bash
# Create .ssh directory if it doesn't exist
mkdir -p ~/.ssh
chmod 700 ~/.ssh

# Add the public key
cat >> ~/.ssh/authorized_keys << 'EOF'
ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCtVl5o3xBqGxJtQcFQOJ/YDvSzXRSpOgK1yIUxfKdfp81pE8yrgz0EBaxmWM11PQSm78frHokt4CLCmOX2yBsVQGmK7HDWGga9wgGOPYgf+VtUibwx9g6VJsfaiIuqbMFalcjN8U+/1bTbk0aNPJU2k34jI3tN1EtOOoTf3B8koOBJ7kSG8HFZq0UV6xih42OEfvfvNTZFi45K55o+FaUcCOJNU6qvjPxAKKvCCRoIh/NEbjlgiC44/sLuPjmfZtrtHfATz28dm8h93+5ouhV2eC/GMC5fh/foTak8caGH00NU4o5dQq30y+2JduL/xMqUjbY284Ys7ISN26H7clLH
EOF

chmod 600 ~/.ssh/authorized_keys
```

3. Test connection from your local machine:
```cmd
ssh -i ubuntu-ky.pem ubuntu@188.245.43.73 "echo Success"
```

## Option 2: Deploy Manually

Since automated SSH deployment requires the key to be authorized, here's how to deploy manually:

### On Your Local Machine:

1. Build the production bundle:
```cmd
npm run build
```

2. Create deployment package:
```cmd
tar -czf deploy.tar.gz .next public package.json package-lock.json next.config.mjs ecosystem.config.js
```

3. Upload files (you'll be prompted for password):
```cmd
scp deploy.tar.gz ubuntu@188.245.43.73:/tmp/
scp server-setup.sh ubuntu@188.245.43.73:/tmp/
```

### On the Server (SSH into 188.245.43.73):

```bash
# 1. Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo bash -
sudo apt-get install -y nodejs

# 2. Install PM2
sudo npm install -g pm2

# 3. Install nginx
sudo apt-get update
sudo apt-get install -y nginx

# 4. Create application directory
sudo mkdir -p /var/www/valtrealtor
cd /var/www/valtrealtor

# 5. Extract deployment
sudo tar -xzf /tmp/deploy.tar.gz
sudo npm ci --production

# 6. Configure nginx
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

sudo ln -sf /etc/nginx/sites-available/valtrealtor /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx

# 7. Start application with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup

# 8. Verify
pm2 status
curl http://localhost:3000
```

## Option 3: Use Password-Based Automated Deployment

If you prefer to enter the password during deployment:

```powershell
.\deploy.ps1
```

This will prompt for the password at each SSH/SCP step.

## Verify Deployment

Once deployed, your application will be available at:
- http://realtor.valtara.ai
- http://188.245.43.73

To check status:
```bash
pm2 status
pm2 logs valtrealtor
```

## SSL Certificate (Optional)

To add HTTPS:
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d realtor.valtara.ai
```
