# Facebook Ads Management Tool - VPS Deployment Guide

## Persyaratan VPS

- **OS**: Ubuntu 20.04 atau 22.04
- **RAM**: Minimal 1GB (Recommended 2GB+)
- **Storage**: Minimal 10GB
- **Access**: Root atau sudo user

---

## Langkah 1: Setup VPS (Jalankan di VPS)

Login ke VPS via SSH:
```bash
ssh root@IP_VPS_KAMU
```

### Update System & Install Prerequisites

```bash
# Update system
apt update && apt upgrade -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs

# Install PostgreSQL
apt install -y postgresql postgresql-contrib

# Install Nginx
apt install -y nginx

# Install PM2 (Process Manager)
npm install -g pm2

# Install Git
apt install -y git
```

---

## Langkah 2: Setup PostgreSQL Database

```bash
# Switch ke postgres user
sudo -u postgres psql

# Di dalam PostgreSQL prompt, jalankan:
CREATE DATABASE fbads;
CREATE USER fbads_user WITH PASSWORD 'GANTI_DENGAN_PASSWORD_AMAN';
GRANT ALL PRIVILEGES ON DATABASE fbads TO fbads_user;
ALTER USER fbads_user CREATEDB;
\q

# Start PostgreSQL
systemctl enable postgresql
systemctl start postgresql
```

---

## Langkah 3: Clone & Setup Project

```bash
# Buat folder untuk project
mkdir -p /var/www
cd /var/www

# Clone dari GitHub
git clone https://github.com/AUR4NK/fb-ads-tool.git
cd fb-ads-tool

# Buat file .env
cat > .env << 'EOF'
DATABASE_URL="postgresql://fbads_user:GANTI_DENGAN_PASSWORD_AMAN@localhost:5432/fbads"
DIRECT_URL="postgresql://fbads_user:GANTI_DENGAN_PASSWORD_AMAN@localhost:5432/fbads"
NODE_ENV="production"
EOF

# Install dependencies
npm install

# Generate Prisma Client
npx prisma generate

# Push database schema
npx prisma db push

# Build project
npm run build

# Copy static files untuk standalone
cp -r .next/static .next/standalone/.next/
cp -r public .next/standalone/
```

---

## Langkah 4: Setup PM2

```bash
# Buat folder log
mkdir -p /var/log/pm2

# Start dengan PM2
pm2 start ecosystem.config.js

# Save PM2 config
pm2 save

# Auto-start saat reboot
pm2 startup
```

---

## Langkah 5: Setup Nginx

```bash
# Buat config Nginx
cat > /etc/nginx/sites-available/fb-ads-tool << 'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name _;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 300s;
    }

    client_max_body_size 50M;
}
EOF

# Enable site
ln -s /etc/nginx/sites-available/fb-ads-tool /etc/nginx/sites-enabled/

# Remove default site (optional)
rm /etc/nginx/sites-enabled/default

# Test config
nginx -t

# Restart Nginx
systemctl restart nginx
systemctl enable nginx
```

---

## Langkah 6: Setup Firewall

```bash
# Allow HTTP & SSH
ufw allow 22
ufw allow 80
ufw allow 443

# Enable firewall
ufw enable
```

---

## Akses Aplikasi

Buka browser dan akses: **http://IP_VPS_KAMU**

---

## Perintah Berguna

### PM2 Commands
```bash
pm2 status              # Cek status
pm2 logs fb-ads-tool    # Lihat logs
pm2 restart fb-ads-tool # Restart
pm2 stop fb-ads-tool    # Stop
pm2 start fb-ads-tool   # Start
```

### Update Aplikasi
```bash
cd /var/www/fb-ads-tool
git pull
npm install
npx prisma generate
npx prisma db push
npm run build
cp -r .next/static .next/standalone/.next/
cp -r public .next/standalone/
pm2 restart fb-ads-tool
```

### Database Backup
```bash
pg_dump -U fbads_user fbads > backup_$(date +%Y%m%d).sql
```

---

## Troubleshooting

### Port 3000 tidak bisa diakses
```bash
# Cek apakah app jalan
pm2 status

# Cek log
pm2 logs fb-ads-tool
```

### Database connection error
```bash
# Test koneksi database
psql -U fbads_user -d fbads -h localhost

# Pastikan PostgreSQL jalan
systemctl status postgresql
```

### Nginx error
```bash
# Test config
nginx -t

# Cek log
tail -f /var/log/nginx/error.log
```

---

## Spesifikasi VPS Recommended

| Users | RAM | CPU | Storage |
|-------|-----|-----|---------|
| 1-10 | 1GB | 1 Core | 10GB |
| 10-50 | 2GB | 2 Core | 20GB |
| 50+ | 4GB+ | 2+ Core | 40GB+ |

---

## Provider VPS Murah Indonesia

| Provider | Harga | RAM |
|----------|-------|-----|
| IDCloudHost | 50rb/bln | 1GB |
| Niagahoster | 75rb/bln | 1GB |
| Dewaweb | 100rb/bln | 1GB |
| DigitalOcean | $4/bln | 512MB |
| Vultr | $2.50/bln | 512MB |
