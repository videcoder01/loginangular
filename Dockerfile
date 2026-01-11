# Etapa de build
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --prod

# Etapa de servidor Nginx
FROM nginx:alpine
COPY --from=build /app/dist/loginangular/usr/share/nginx/html