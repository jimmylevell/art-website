###############################################################################################
# art-website backend - BUILD
###############################################################################################
FROM node:24-slim AS art-website-backend-build

WORKDIR /srv/app

# Install dependencies first, so this layer stays cached when only source files change
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# The admin panel is a static bundle: the public URL of the API is compiled into it
ARG PUBLIC_URL=https://api.art.app.levell.ch
RUN NODE_ENV=production PUBLIC_URL=$PUBLIC_URL npm run build
RUN npm prune --omit=dev

###############################################################################################
# art-website backend - DEPLOY
###############################################################################################
FROM node:24-slim AS art-website-backend-deploy

WORKDIR /srv/app
ENV NODE_ENV=production

COPY --from=art-website-backend-build --chown=node:node /srv/app ./
COPY ./docker/entrypoint.prod.sh /docker/entrypoint.prod.sh
# Strip carriage returns in case the image is built from a Windows checkout
RUN sed -i 's/\r$//' /docker/entrypoint.prod.sh && chmod +x /docker/entrypoint.prod.sh

# New volumes take over the owner of these folders, which keeps them writable for "node"
RUN mkdir -p data public/uploads && chown node:node /srv/app data public/uploads

USER node
EXPOSE 1337
ENTRYPOINT [ "/docker/entrypoint.prod.sh" ]
