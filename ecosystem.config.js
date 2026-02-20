module.exports = {
  apps: [
    {
      name: 'fb-ads-tool',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      cwd: '/var/www/fb-ads-tool', // Ganti dengan path project kamu
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: '/var/log/pm2/fb-ads-tool-error.log',
      out_file: '/var/log/pm2/fb-ads-tool-out.log',
      log_file: '/var/log/pm2/fb-ads-tool.log',
      time: true,
    },
  ],
};
