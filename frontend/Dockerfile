###############################################################################################
# art-website frontend - BUILD
###############################################################################################
FROM node:24-slim AS art-website-frontend-build

WORKDIR /srv/app

# Install dependencies first, so this layer stays cached when only source files change
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# VITE_* values are compiled into the static bundle, so they are set at image build time
ARG VITE_API_URL=https://api.art.app.levell.ch
RUN VITE_API_URL=$VITE_API_URL npm run build

###############################################################################################
# art-website frontend - DEPLOY
###############################################################################################
FROM nginxinc/nginx-unprivileged:stable-alpine AS art-website-frontend-deploy

COPY ./docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=art-website-frontend-build /srv/app/dist /usr/share/nginx/html

EXPOSE 8080
