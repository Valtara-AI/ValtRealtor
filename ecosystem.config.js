module.exports = {
  apps: [{
    name: 'valtrealtor',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/valtrealtor',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: '/root/.pm2/logs/valtrealtor-error.log',
    out_file: '/root/.pm2/logs/valtrealtor-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z'
  }]
};
