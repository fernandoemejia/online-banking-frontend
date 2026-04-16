FROM node:20-bullseye AS build
WORKDIR /workspace
COPY package.json ./
RUN npm install
COPY . ./
RUN npm run build -- --output-path=dist/online-banking-frontend

FROM nginx:alpine
COPY --from=build /workspace/dist/online-banking-frontend /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 4200
CMD ["nginx", "-g", "daemon off;"]
