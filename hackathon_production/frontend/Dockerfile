FROM node:22-alpine AS build
WORKDIR /app
COPY package.json tsconfig.json ./
RUN npm install
COPY index.html ./
COPY src ./src
ARG VITE_PYTHON_URL
ARG VITE_NODE_URL
ENV VITE_PYTHON_URL=$VITE_PYTHON_URL
ENV VITE_NODE_URL=$VITE_NODE_URL
RUN npm run build
FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
