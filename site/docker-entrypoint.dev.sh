#!/bin/bash

# to be ran after bind mounts initialize
mkdir -p /app/build && ln -sf /app/build /usr/share/nginx/html/static
ln -sf /app/src/nginx.conf /etc/nginx/conf.d/default.conf
npm run dev >/app/esbuild.log 2>&1 &
nginx -g 'daemon off;'
