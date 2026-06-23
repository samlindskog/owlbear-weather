FROM nginx:1.31.1 AS base
RUN apt-get update
RUN apt-get install -y nodejs npm vim
WORKDIR /app
COPY . .
RUN npm install


FROM base AS dev
ENV API_URI=http://localhost:80/api
EXPOSE 80
CMD ["/app/docker-entrypoint.dev.sh"]


FROM base AS preprod
ENV API_URI=http://slindskog.net/ob/weather/api
RUN npm run prod


FROM nginx:1.31.1 AS prod
EXPOSE 80
COPY --from=preprod /app/build /usr/share/nginx/html/static
COPY ./src/nginx.conf /etc/nginx/conf.d/default.conf
