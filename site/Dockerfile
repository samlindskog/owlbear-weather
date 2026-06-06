FROM nginx:1.31.1 as base

ENV BUILD_DIR=/usr/share/nginx/html/static
RUN apt-get install -y nodejs

WORKDIR /app
COPY . .
RUN npm install


FROM base as dev
EXPOSE 80
CMD ["npm run dev & nginx -g 'daemon off;'"]


FROM base as preprod
RUN ["npm", "run prod"]


FROM nginx:1.31.1 as prod
EXPOSE 80
COPY --from=preprod /usr/share/nginx/html/static /usr/share/nginx/html/static
