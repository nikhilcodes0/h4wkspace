#!/data/data/com.termux/files/usr/bin/bash
sshd

#wake-lock
termux-wake-lock

#Redis
redis-server --daemonize yes

# nginx
ln -sf /data/data/com.termux/files/home/h4wkspace/nginx/nginx.conf $PREFIX/etc/nginx/nginx.conf

#nginx - start only if not running
nginx 2>/dev/null || true

#PM2
pm2 start /data/data/com.termux/files/home/h4wkspace/pm2/ecosystem.config.js
