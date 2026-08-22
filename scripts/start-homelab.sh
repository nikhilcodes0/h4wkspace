#!/data/data/com.termux/files/usr/bin/bash
sshd
termux-wake-lock
pg_ctl -D $PREFIX/var/lib/postgresql start
redis-server --daemonize yes
ln -sf /data/data/com.termux/files/home/h4wkspace/nginx/nginx.conf $PREFIX/etc/nginx/nginx.conf
nginx
pm2 start /data/data/com.termux/files/home/h4wkspace/pm2/ecosystem.config.js
