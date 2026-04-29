#!/data/data/com.termux/files/usr/bin/bash
termux-wake-lock
redis-server --daemonize yes
nginx
pm2 start ~/h4wkspace/pm2/ecosystem.config.js
sshd

