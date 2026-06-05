FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN npm i -g pnpm@11.1.3

ARG VITE_DOMAIN_NAME
ARG VITE_YA_OAUTH_CLIENT_ID
ARG VITE_YA_OAUTH_URL

ENV VITE_DOMAIN_NAME=$VITE_DOMAIN_NAME
ENV VITE_YA_OAUTH_CLIENT_ID=$VITE_YA_OAUTH_CLIENT_ID
ENV VITE_YA_OAUTH_URL=$VITE_YA_OAUTH_URL

ENV HUSKY=0

RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 5173
