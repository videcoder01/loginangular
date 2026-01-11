# LoginAngular (Front-end only)

Proyecto Angular de ejemplo que implementa un formulario de login con Angular Material siguiendo buenas prácticas (Reactive Forms, validaciones, AuthService simulado y AuthGuard).

✅ **Características principales**
- Login con Angular Material
- Validaciones con Reactive Forms
- `AuthService` simulado (retorna éxito sólo para user@example.com / password123)
- `AuthGuard` para rutas protegidas
- Tests unitarios (Karma/Jasmine básicos)

## Requisitos
- Node.js >= 18
- npm

## Instalación
1. npm install
2. npx ng serve
3. npx ng serve --proxy-config proxy.conf.json
4. npm install -g @angular/cli



Accede a http://localhost:4200

## Buenas prácticas incluidas
- Uso de Reactive Forms y validaciones en el componente de login
- Responsividad y accesibilidad básica (labels, aria)
- Separación de responsabilidades: `AuthService`, `AuthGuard`, componentes

>Nota: Este repositorio tiene únicamente el front-end; el `AuthService` es simulado para facilitar testing y desarrollo local.



project-root/
├── docker-compose.yml
├── frontend/
│   └── Dockerfile
├── backend/
│   └── Dockerfile



# Etapa de build
FROM node:18 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --prod

# Etapa de servidor Nginx
FROM nginx:alpine
COPY --from=build /app/dist/<nombre-app-angular> /usr/share/nginx/html


